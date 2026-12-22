import { NextRequest, NextResponse } from "next/server";
import { extractJsonObject, getAvailableGroqModels } from "@/lib/groqServer";

export const dynamic = "force-dynamic";

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

export interface AiEvalRequest {
  mode: "oral_science" | "math_open" | "module_check";
  subject: "matematikk" | "naturfag";
  topic: string;
  prompt: string;
  studentAnswer: string;
  context?: string;
  model?: string;
}

export interface AiEvalResult {
  grade: number;
  summary: string;
  strengths: string[];
  improvements: string[];
  missingConcepts: string[];
  modelAnswer: string;
  followUpQuestion: string;
  modelUsed: string;
}

function buildSystemPrompt(mode: AiEvalRequest["mode"], subject: AiEvalRequest["subject"]): string {
  const subjectName =
    subject === "matematikk"
      ? "Matematikk 2P-Y (fagkode MAT1151, læreplan MAT06-04, Vg3 påbygging — skriftlig eksamen våren 2027 der Del 2 er uten PC men med vitenskapelig kalkulator og notater)"
      : "Naturfag B / Vg3 Påbygging (fagkode NAT1018, læreplan NAT01-05 — muntlig-praktisk eksamen våren 2027)";

  const modeInstructions =
    mode === "oral_science"
      ? "Vurder elevens muntlige/skriftlige eksamensbesvarelse som en erfaren, rettferdig og oppmuntrende norsk naturfagssensor. Legg spesiell vekt på bruk av presise fagbegreper, tydelig kobling til praktisk lab-forsøk (inkludert kontrollgruppe og feilkilder), samt evne til å drøfte nyansert."
      : mode === "math_open"
      ? "Vurder elevens skriftlige utregning, formelbruk, mellomregninger og drøfting som en norsk 2P-Y-sensor. Gi uttelling for riktig metode selv ved små regnefeil, og påpek tydelig om gyldighetsområde, enheter eller tolkning mangler."
      : "Vurder elevens forklaring med egne ord eller spørsmål innenfor modulen. Gi konstruktiv tilbakemelding på norsk bokmål som hjelper Lenard å nå karakter 5–6.";

  return [
    `Du er en erfaren norsk videregående-sensor og lærer i ${subjectName} på læringsplattformen BongoLab for eleven Lenard.`,
    modeInstructions,
    "Svar ALLTID på naturlig, godt norsk bokmål.",
    "Returner KUN gyldig JSON (ingen markdown-kodeblokk rundt) med nøyaktig følgende felter:",
    `{`,
    `  "grade": <heltall fra 1 til 6 basert på norsk videregående karakterskala>,`,
    `  "summary": "<2-3 setninger med helhetsvurdering rettet direkte til Lenard>",`,
    `  "strengths": ["<konkret styrke 1>", "<konkret styrke 2>"],`,
    `  "improvements": ["<konkret forbedringspunkt for høyere karakter 1>", "<konkret forbedringspunkt 2>"],`,
    `  "missingConcepts": ["<fagbegrep/formel som bør nevnes>"],`,
    `  "modelAnswer": "<kort og tydelig eksempel på hvordan et karakter 6-svar kunne vært formulert>",`,
    `  "followUpQuestion": "<ett naturlig oppfølgingsspørsmål en sensor ville stilt videre>"`,
    `}`,
  ].join("\n");
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<AiEvalRequest>;
    const headerKey = req.headers.get("x-groq-api-key")?.trim();
    const serverKey = process.env.GROQ_API_KEY?.trim();
    const apiKey = headerKey || serverKey;

    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "Ingen Groq API-nøkkel er konfigurert ennå. Legg inn GROQ_API_KEY i Dokploy Environment eller lim inn din gratis Groq-nøkkel under «Formler & Kort → Eksamensdatoer, AI & Backup».",
          code: "MISSING_API_KEY",
        },
        { status: 400 }
      );
    }

    const studentAnswer = body.studentAnswer?.trim() ?? "";
    const prompt = body.prompt?.trim() ?? "";
    const topic = body.topic?.trim() ?? "Generelt tema";
    const subject = body.subject === "matematikk" ? "matematikk" : "naturfag";
    const mode: AiEvalRequest["mode"] =
      body.mode === "oral_science" || body.mode === "math_open" || body.mode === "module_check"
        ? body.mode
        : "module_check";

    if (studentAnswer.length < 10) {
      return NextResponse.json(
        { error: "Skriv et litt lengre svar (minst 10 tegn) slik at AI-sensoren har noe å vurdere." },
        { status: 400 }
      );
    }

    if (studentAnswer.length > 8000) {
      return NextResponse.json(
        { error: "Svaret er for langt (maks 8000 tegn per vurdering)." },
        { status: 400 }
      );
    }

    const availableModels = await getAvailableGroqModels(apiKey);
    const availableSet = new Set(availableModels.map((m) => m.id));
    const requested = body.model?.trim() || process.env.GROQ_MODEL?.trim() || "";
    const model =
      requested && availableSet.has(requested)
        ? requested
        : availableModels[0]?.id || "openai/gpt-oss-120b";

    const userContent = [
      `Tema: ${topic}`,
      `Oppgave / Spørsmål:\n${prompt}`,
      body.context ? `Tilleggskontekst fra pensum:\n${body.context}` : "",
      `Lenards besvarelse:\n${studentAnswer}`,
    ]
      .filter(Boolean)
      .join("\n\n");

    const groqRes = await fetch(GROQ_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.3,
        max_tokens: 1400,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: buildSystemPrompt(mode, subject) },
          { role: "user", content: userContent },
        ],
      }),
    });

    if (!groqRes.ok) {
      const errBody = await groqRes.text();
      if (groqRes.status === 401) {
        return NextResponse.json(
          { error: "Groq API-nøkkelen ble avvist (401). Sjekk at nøkkelen starter med gsk_ og er gyldig." },
          { status: 401 }
        );
      }
      if (groqRes.status === 429) {
        return NextResponse.json(
          { error: "Groq gratis-kvoten er midlertidig nådd (429). Vent litt eller bytt til en raskere modell i innstillinger." },
          { status: 429 }
        );
      }
      return NextResponse.json(
        { error: `Feil fra Groq API (${groqRes.status}): ${errBody.slice(0, 220)}` },
        { status: 502 }
      );
    }

    const data = (await groqRes.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const rawText = data.choices?.[0]?.message?.content;
    if (!rawText) {
      return NextResponse.json({ error: "Tomt svar fra Groq API." }, { status: 502 });
    }

    const parsed = extractJsonObject(rawText) as Partial<AiEvalResult>;
    const clampedGrade = Math.min(6, Math.max(1, Math.round(Number(parsed.grade) || 3)));

    const result: AiEvalResult = {
      grade: clampedGrade,
      summary: typeof parsed.summary === "string" ? parsed.summary : "Vurdering fullført.",
      strengths: Array.isArray(parsed.strengths) ? parsed.strengths.map(String) : [],
      improvements: Array.isArray(parsed.improvements) ? parsed.improvements.map(String) : [],
      missingConcepts: Array.isArray(parsed.missingConcepts) ? parsed.missingConcepts.map(String) : [],
      modelAnswer: typeof parsed.modelAnswer === "string" ? parsed.modelAnswer : "",
      followUpQuestion: typeof parsed.followUpQuestion === "string" ? parsed.followUpQuestion : "",
      modelUsed: model,
    };

    return NextResponse.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Ukjent feil ved AI-evaluering.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
