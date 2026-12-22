const GROQ_MODELS_URL = "https://api.groq.com/openai/v1/models";

const EXCLUDED_SUBSTRINGS = [
  "whisper",
  "tts",
  "orpheus",
  "guard",
  "safeguard",
  "embed",
  "moderation",
  "distil-whisper",
];

const PREFERRED_ORDER = [
  "openai/gpt-oss-120b",
  "openai/gpt-oss-20b",
  "qwen/qwen3",
  "meta-llama/llama-4-maverick",
  "meta-llama/llama-4-scout",
  "llama-3.3-70b-versatile",
  "llama-3.1-8b-instant",
];

export interface GroqModelOption {
  id: string;
  label: string;
}

let cachedModels: { expiresAt: number; keyHash: string; models: GroqModelOption[] } | null = null;

function scoreModel(id: string): number {
  const lower = id.toLowerCase();
  for (let i = 0; i < PREFERRED_ORDER.length; i++) {
    if (lower.startsWith(PREFERRED_ORDER[i])) {
      return 100 - i * 10;
    }
  }
  return 10;
}

function formatLabel(id: string, isTop: boolean): string {
  return isTop ? `${id} (Anbefalt)` : id;
}

export async function getAvailableGroqModels(apiKey?: string): Promise<GroqModelOption[]> {
  const fallback: GroqModelOption[] = [
    { id: "openai/gpt-oss-120b", label: "openai/gpt-oss-120b (Anbefalt)" },
    { id: "openai/gpt-oss-20b", label: "openai/gpt-oss-20b (Rask)" },
  ];

  const key = apiKey?.trim();
  if (!key) return fallback;

  const keyHash = key.slice(-8);
  if (cachedModels && cachedModels.keyHash === keyHash && Date.now() < cachedModels.expiresAt) {
    return cachedModels.models;
  }

  try {
    const res = await fetch(GROQ_MODELS_URL, {
      headers: { Authorization: `Bearer ${key}` },
      cache: "no-store",
    });
    if (!res.ok) return fallback;

    const json = (await res.json()) as {
      data?: { id: string; active?: boolean }[];
    };

    const rawIds = (json.data ?? [])
      .filter((m) => m.active !== false)
      .map((m) => m.id)
      .filter((id) => {
        const lower = id.toLowerCase();
        return !EXCLUDED_SUBSTRINGS.some((bad) => lower.includes(bad));
      });

    if (rawIds.length === 0) return fallback;

    const sorted = rawIds.sort((a, b) => scoreModel(b) - scoreModel(a) || a.localeCompare(b));
    const models = sorted.map((id, idx) => ({ id, label: formatLabel(id, idx === 0) }));

    cachedModels = {
      expiresAt: Date.now() + 10 * 60 * 1000,
      keyHash,
      models,
    };
    return models;
  } catch {
    return fallback;
  }
}

export function extractJsonObject(raw: string): Record<string, unknown> {
  const withoutThink = raw.replace(/<think>[\s\S]*?<\/think>/gi, "").trim();
  const strippedFence = withoutThink
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  try {
    return JSON.parse(strippedFence) as Record<string, unknown>;
  } catch {
    const start = strippedFence.indexOf("{");
    const end = strippedFence.lastIndexOf("}");
    if (start !== -1 && end > start) {
      return JSON.parse(strippedFence.slice(start, end + 1)) as Record<string, unknown>;
    }
    throw new Error("Kunne ikke tolke JSON-svar fra AI-modellen.");
  }
}
