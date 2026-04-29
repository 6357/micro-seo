"use client";

import type { SeoSpec } from "@/types/seo-spec";
import SpecCard from "./SpecCard";
import { specsToMarkdown } from "@/lib/markdown";

interface SpecListProps {
  specs: SeoSpec[];
}

export default function SpecList({ specs }: SpecListProps) {
  function handleExport() {
    const markdown = specsToMarkdown(specs);
    const blob = new Blob([markdown], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const a = document.createElement("a");
    a.href = url;
    a.download = `seo-specs-${timestamp}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="w-full max-w-5xl">
      <div className="mb-6 flex items-center justify-between">
        <p className="text-gray-600">
          {specs.length} page {specs.length === 1 ? "spec" : "specs"} generated
        </p>
        <button
          onClick={handleExport}
          className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
        >
          Export to Markdown
        </button>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {specs.map((spec) => (
          <SpecCard key={spec.id} spec={spec} />
        ))}
      </div>
    </div>
  );
}
