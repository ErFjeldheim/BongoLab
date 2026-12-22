import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const DEFAULT_MODEL = "llama-3.3-70b-versatile";

export async function GET() {
  const hasServerKey = Boolean(process.env.GROQ_API_KEY && process.env.GROQ_API_KEY.trim().length > 0);
  const defaultModel = process.env.GROQ_MODEL?.trim() || DEFAULT_MODEL;

  return NextResponse.json({
    configuredOnServer: hasServerKey,
    defaultModel,
    availableModels: [
      { id: "llama-3.3-70b-versatile", label: "Llama 3.3 70B (Anbefalt — best norsk & faglig kvalitet)" },
      { id: "llama-3.1-8b-instant", label: "Llama 3.1 8B Instant (Ekstra rask, høy gratis kvote)" },
    ],
  });
}
