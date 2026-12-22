import { NextResponse } from "next/server";
import { getAvailableGroqModels } from "@/lib/groqServer";

export const dynamic = "force-dynamic";

export async function GET() {
  const serverKey = process.env.GROQ_API_KEY?.trim() || "";
  const hasServerKey = serverKey.length > 0;
  const availableModels = await getAvailableGroqModels(serverKey || undefined);

  const envModel = process.env.GROQ_MODEL?.trim();
  const defaultModel =
    envModel && availableModels.some((m) => m.id === envModel)
      ? envModel
      : availableModels[0]?.id || "openai/gpt-oss-120b";

  return NextResponse.json({
    configuredOnServer: hasServerKey,
    defaultModel,
    availableModels,
  });
}
