import { NextRequest, NextResponse } from "next/server";
import { generateWithOllama } from "@/lib/ollama";
import { buildSystemPrompt, buildUserPrompt, parsePlatformContent } from "@/lib/prompts";
import type { GenerateRequest, GenerateResponse, Platform } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const body: GenerateRequest = await req.json();

    if (!body.topic || !body.platforms?.length) {
      return NextResponse.json(
        { success: false, results: [], error: "Topic and platforms are required." },
        { status: 400 }
      );
    }

    const results = await Promise.all(
      body.platforms.map(async (platform: Platform) => {
        const messages = [
          { role: "system" as const, content: buildSystemPrompt(platform) },
          { role: "user" as const, content: buildUserPrompt(body.topic) },
        ];

        const raw = await generateWithOllama(messages);
        return parsePlatformContent(raw, platform);
      })
    );

    const response: GenerateResponse = { success: true, results };
    return NextResponse.json(response);
  } catch (err) {
    const errorMessage =
      err instanceof Error ? err.message : "An unknown error occurred";

    const isOllamaError =
      errorMessage.includes("Ollama") ||
      errorMessage.includes("fetch") ||
      errorMessage.includes("ECONNREFUSED");

    return NextResponse.json(
      {
        success: false,
        results: [],
        error: isOllamaError
          ? "Ollama is not running. Please start Ollama and ensure a model is pulled (e.g., `ollama pull llama3.2`)."
          : errorMessage,
      },
      { status: isOllamaError ? 503 : 500 }
    );
  }
}
