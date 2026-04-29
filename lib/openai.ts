import OpenAI from "openai";
import type { GenerateResponse } from "../types/seo-spec";

const SYSTEM_PROMPT = `You are an expert SEO strategist. Given a product, tool, or website description, generate exactly 30 micro-SEO page specifications.

Each spec must include:
- id: sequential number (1-30)
- title: a specific, search-optimized page title
- searchIntent: one of "informational", "navigational", "commercial", "transactional"
- layout: a brief description of the ideal page layout (e.g., "listicle with comparison table", "single product landing page with testimonials")
- cta: a specific call-to-action for the page

Respond with a JSON object: { "specs": [ { id, title, searchIntent, layout, cta }, ... ] }

Aim for a diverse mix of search intents. Cover different stages of the buyer journey.`;

export function buildMessages(
  input: string
): Array<{ role: "system" | "user"; content: string }> {
  return [
    { role: "system", content: SYSTEM_PROMPT },
    {
      role: "user",
      content: `Generate 30 SEO page specs for the following product/tool:\n\n${input}`,
    },
  ];
}

export function parseGenerateResponse(raw: string): GenerateResponse {
  const parsed = JSON.parse(raw);
  if (!parsed.specs || !Array.isArray(parsed.specs)) {
    throw new Error("missing specs array");
  }
  return { specs: parsed.specs };
}

export async function generateSpecs(
  input: string,
  apiKey: string
): Promise<GenerateResponse> {
  const client = new OpenAI({ apiKey });

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30_000);

  try {
    const completion = await client.chat.completions.create(
      {
        model: "gpt-4o-mini",
        messages: buildMessages(input),
        response_format: { type: "json_object" },
        temperature: 0.8,
      },
      { signal: controller.signal }
    );

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error("Empty response from OpenAI");
    }

    return parseGenerateResponse(content);
  } finally {
    clearTimeout(timeout);
  }
}
