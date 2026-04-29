import type { SeoSpec } from "../types/seo-spec";

export function specsToMarkdown(specs: SeoSpec[]): string {
  const date = new Date().toISOString().split("T")[0];
  const header = `# SEO Page Specs\n\nGenerated: ${date}\n\n---\n`;

  if (specs.length === 0) {
    return header;
  }

  const sections = specs.map(
    (spec) =>
      `## ${spec.id}. ${spec.title}\n\n- **Search Intent:** ${spec.searchIntent}\n- **Layout:** ${spec.layout}\n- **CTA:** ${spec.cta}`
  );

  return header + "\n" + sections.join("\n\n---\n\n") + "\n";
}
