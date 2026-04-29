import { NextRequest, NextResponse } from "next/server";
import { generateSpecs } from "@/lib/openai";
import type { GenerateRequest } from "@/types/seo-spec";

export async function POST(request: NextRequest) {
  let body: GenerateRequest;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }

  if (!body.input?.trim()) {
    return NextResponse.json(
      { error: "Input is required" },
      { status: 400 }
    );
  }

  if (!body.apiKey?.trim()) {
    return NextResponse.json(
      { error: "OpenAI API key is required" },
      { status: 400 }
    );
  }

  try {
    const result = await generateSpecs(body.input, body.apiKey);
    return NextResponse.json(result);
  } catch (error: unknown) {
    if (error instanceof Error) {
      if (error.message.includes("abort")) {
        return NextResponse.json(
          { error: "Request timed out" },
          { status: 504 }
        );
      }

      if (
        error.message.includes("Incorrect API key") ||
        error.message.includes("invalid_api_key")
      ) {
        return NextResponse.json(
          { error: "Invalid OpenAI API key" },
          { status: 401 }
        );
      }

      if (error.message.includes("Rate limit")) {
        return NextResponse.json(
          { error: "Rate limited, please retry" },
          { status: 429 }
        );
      }
    }

    return NextResponse.json(
      { error: "Failed to generate specs" },
      { status: 500 }
    );
  }
}
