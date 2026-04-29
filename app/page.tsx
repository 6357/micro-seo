"use client";

import { useState } from "react";
import InputForm from "@/components/InputForm";
import SpecList from "@/components/SpecList";
import type { SeoSpec } from "@/types/seo-spec";

export default function Home() {
  const [specs, setSpecs] = useState<SeoSpec[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(input: string, apiKey: string) {
    setIsLoading(true);
    setError(null);
    setSpecs([]);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input, apiKey }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong");
        return;
      }

      setSpecs(data.specs);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen flex-col items-center px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold text-gray-900">
        Micro-SEO Page Generator
      </h1>
      <p className="mb-8 text-gray-500">
        Enter a URL or description to generate 30 SEO page specs
      </p>

      <InputForm onSubmit={handleSubmit} isLoading={isLoading} />

      {error && (
        <div className="mt-6 w-full max-w-2xl rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
          {error}
        </div>
      )}

      {specs.length > 0 && (
        <div className="mt-10 w-full flex justify-center">
          <SpecList specs={specs} />
        </div>
      )}
    </main>
  );
}
