"use client";

import type { AiEvalRequest, AiEvalResult } from "@/app/api/ai/evaluate/route";

const GROQ_KEY_STORAGE = "bongolab_groq_api_key_v1";
const GROQ_MODEL_STORAGE = "bongolab_groq_model_v1";

export interface AiStatusResponse {
  configuredOnServer: boolean;
  defaultModel: string;
  availableModels: { id: string; label: string }[];
}

export function getLocalGroqKey(): string {
  if (typeof window === "undefined") return "";
  try {
    return window.localStorage.getItem(GROQ_KEY_STORAGE) ?? "";
  } catch {
    return "";
  }
}

export function setLocalGroqKey(key: string): void {
  if (typeof window === "undefined") return;
  try {
    const trimmed = key.trim();
    if (!trimmed) {
      window.localStorage.removeItem(GROQ_KEY_STORAGE);
    } else {
      window.localStorage.setItem(GROQ_KEY_STORAGE, trimmed);
    }
  } catch {
    // ignore storage errors
  }
}

export function getLocalGroqModel(): string {
  if (typeof window === "undefined") return "";
  try {
    return window.localStorage.getItem(GROQ_MODEL_STORAGE) ?? "";
  } catch {
    return "";
  }
}

export function setLocalGroqModel(model: string): void {
  if (typeof window === "undefined") return;
  try {
    if (!model) {
      window.localStorage.removeItem(GROQ_MODEL_STORAGE);
    } else {
      window.localStorage.setItem(GROQ_MODEL_STORAGE, model);
    }
  } catch {
    // ignore
  }
}

export async function fetchAiStatus(): Promise<AiStatusResponse> {
  const res = await fetch("/api/ai/status", { cache: "no-store" });
  if (!res.ok) {
    return {
      configuredOnServer: false,
      defaultModel: "llama-3.3-70b-versatile",
      availableModels: [
        { id: "llama-3.3-70b-versatile", label: "Llama 3.3 70B (Anbefalt)" },
        { id: "llama-3.1-8b-instant", label: "Llama 3.1 8B Instant" },
      ],
    };
  }
  return (await res.json()) as AiStatusResponse;
}

export async function runAiEvaluation(
  payload: Omit<AiEvalRequest, "model">
): Promise<{ ok: true; data: AiEvalResult } | { ok: false; error: string; code?: string }> {
  const localKey = getLocalGroqKey();
  const localModel = getLocalGroqModel();

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (localKey) {
    headers["x-groq-api-key"] = localKey;
  }

  const res = await fetch("/api/ai/evaluate", {
    method: "POST",
    headers,
    body: JSON.stringify({
      ...payload,
      model: localModel || undefined,
    }),
  });

  const json = (await res.json()) as Partial<AiEvalResult> & { error?: string; code?: string };
  if (!res.ok) {
    return {
      ok: false,
      error: json.error || "Noe gikk galt under AI-vurderingen.",
      code: json.code,
    };
  }
  return { ok: true, data: json as AiEvalResult };
}
