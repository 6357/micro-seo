import { describe, it, expect } from "vitest";
import { buildMessages, parseGenerateResponse } from "../openai";

describe("buildMessages", () => {
  it("returns system and user messages", () => {
    const messages = buildMessages("https://example.com");

    expect(messages).toHaveLength(2);
    expect(messages[0].role).toBe("system");
    expect(messages[0].content).toContain("SEO");
    expect(messages[0].content).toContain("30");
    expect(messages[1].role).toBe("user");
    expect(messages[1].content).toContain("https://example.com");
  });

  it("includes search intent types in system message", () => {
    const messages = buildMessages("some tool");

    expect(messages[0].content).toContain("informational");
    expect(messages[0].content).toContain("navigational");
    expect(messages[0].content).toContain("commercial");
    expect(messages[0].content).toContain("transactional");
  });
});

describe("parseGenerateResponse", () => {
  it("parses valid specs JSON", () => {
    const json = JSON.stringify({
      specs: [
        {
          id: 1,
          title: "Test Page",
          searchIntent: "informational",
          layout: "blog post",
          cta: "Sign up",
        },
      ],
    });

    const result = parseGenerateResponse(json);

    expect(result.specs).toHaveLength(1);
    expect(result.specs[0].title).toBe("Test Page");
    expect(result.specs[0].searchIntent).toBe("informational");
  });

  it("throws on invalid JSON", () => {
    expect(() => parseGenerateResponse("not json")).toThrow();
  });

  it("throws when specs array is missing", () => {
    expect(() => parseGenerateResponse(JSON.stringify({ data: [] }))).toThrow(
      "missing specs array"
    );
  });
});
