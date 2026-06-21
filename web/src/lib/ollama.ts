import type { OllamaConfig } from "./types";

const DEFAULT_CONFIG: OllamaConfig = {
  baseUrl: process.env.OLLAMA_BASE_URL || "http://localhost:11434",
  model: process.env.OLLAMA_MODEL || "llama3.2",
};

export interface OllamaMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface OllamaRequestBody {
  model: string;
  messages: OllamaMessage[];
  stream: boolean;
  options?: {
    temperature?: number;
    max_tokens?: number;
  };
}

export async function generateWithOllama(
  messages: OllamaMessage[],
  config: Partial<OllamaConfig> = {}
): Promise<string> {
  const { baseUrl, model } = { ...DEFAULT_CONFIG, ...config };

  const body: OllamaRequestBody = {
    model,
    messages,
    stream: false,
    options: {
      temperature: 0.7,
      max_tokens: 1024,
    },
  };

  const response = await fetch(`${baseUrl}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Ollama error (${response.status}): ${text}`);
  }

  const data = await response.json();
  return data.message?.content || "";
}

export async function checkOllamaStatus(
  config: Partial<OllamaConfig> = {}
): Promise<{ running: boolean; models?: string[]; error?: string }> {
  const { baseUrl } = { ...DEFAULT_CONFIG, ...config };

  try {
    const res = await fetch(`${baseUrl}/api/tags`, {
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) {
      return { running: false, error: `Ollama returned status ${res.status}` };
    }
    const data = await res.json();
    const models = (data.models || []).map(
      (m: { name: string }) => m.name
    );
    return { running: true, models };
  } catch (err) {
    return {
      running: false,
      error: err instanceof Error ? err.message : "Unknown error",
    };
  }
}
