import type { SeoSpec, SearchIntent } from "@/types/seo-spec";

const INTENT_COLORS: Record<SearchIntent, string> = {
  informational: "bg-blue-100 text-blue-800",
  navigational: "bg-green-100 text-green-800",
  commercial: "bg-amber-100 text-amber-800",
  transactional: "bg-purple-100 text-purple-800",
};

interface SpecCardProps {
  spec: SeoSpec;
}

export default function SpecCard({ spec }: SpecCardProps) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-2 text-sm text-gray-400">#{spec.id}</div>
      <h3 className="mb-3 text-lg font-bold text-gray-900">{spec.title}</h3>
      <span
        className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${INTENT_COLORS[spec.searchIntent]}`}
      >
        {spec.searchIntent}
      </span>
      <div className="mt-3 space-y-1 text-sm text-gray-600">
        <p>
          <span className="font-medium text-gray-700">Layout:</span>{" "}
          {spec.layout}
        </p>
        <p>
          <span className="font-medium text-gray-700">CTA:</span> {spec.cta}
        </p>
      </div>
    </div>
  );
}
