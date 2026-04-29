import { describe, it, expect } from "vitest";
import { specsToMarkdown } from "../markdown";
import type { SeoSpec } from "../../types/seo-spec";

describe("specsToMarkdown", () => {
  it("converts a single spec to markdown", () => {
    const specs: SeoSpec[] = [
      {
        id: 1,
        title: "How to Choose the Best Project Management Tool",
        searchIntent: "informational",
        layout: "listicle with comparison table",
        cta: "Start free trial",
      },
    ];

    const result = specsToMarkdown(specs);

    expect(result).toContain("# SEO Page Specs");
    expect(result).toContain("Generated:");
    expect(result).toContain(
      "## 1. How to Choose the Best Project Management Tool"
    );
    expect(result).toContain("- **Search Intent:** informational");
    expect(result).toContain("- **Layout:** listicle with comparison table");
    expect(result).toContain("- **CTA:** Start free trial");
  });

  it("converts multiple specs with separators", () => {
    const specs: SeoSpec[] = [
      {
        id: 1,
        title: "First Page",
        searchIntent: "informational",
        layout: "blog post",
        cta: "Sign up",
      },
      {
        id: 2,
        title: "Second Page",
        searchIntent: "transactional",
        layout: "landing page",
        cta: "Buy now",
      },
    ];

    const result = specsToMarkdown(specs);

    expect(result).toContain("## 1. First Page");
    expect(result).toContain("## 2. Second Page");
    const sections = result.split("---");
    expect(sections.length).toBeGreaterThanOrEqual(3);
  });

  it("returns empty doc for empty array", () => {
    const result = specsToMarkdown([]);

    expect(result).toContain("# SEO Page Specs");
    expect(result).not.toContain("##");
  });
});
