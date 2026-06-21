"use client";

import { useState } from "react";
import Shell from "@/components/layout/Shell";
import ImagePreview from "@/components/layout/ImagePreview";
import type { Platform, PlatformContent, GenerateResponse } from "@/lib/types";

const platformMeta: Record<Platform, { label: string; icon: string; color: string }> = {
  linkedin: { label: "LinkedIn", icon: "◈", color: "text-primary" },
  "instagram-reel": { label: "Instagram Reel", icon: "▣", color: "text-accent" },
  "youtube-short": { label: "YouTube Short", icon: "▶", color: "text-text-primary" },
  "youtube-long": { label: "YouTube Long", icon: "▤", color: "text-text-secondary" },
};

const allPlatforms = Object.entries(platformMeta).map(([id, meta]) => ({
  id: id as Platform,
  ...meta,
}));

export default function GeneratePage() {
  const [topic, setTopic] = useState("");
  const [selected, setSelected] = useState<Platform[]>([]);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<PlatformContent[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const togglePlatform = (platform: Platform) => {
    setSelected((prev) =>
      prev.includes(platform)
        ? prev.filter((p) => p !== platform)
        : [...prev, platform]
    );
  };

  const handleGenerate = async () => {
    if (!topic.trim() || selected.length === 0) return;

    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: topic.trim(), platforms: selected }),
      });

      const data: GenerateResponse = await res.json();

      if (!data.success) {
        setError(data.error || "Generation failed.");
      } else {
        setResults(data.results);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Shell>
      <div className="flex flex-col gap-8 max-w-4xl">
        <div>
          <h1 className="font-sans text-text-primary text-3xl font-medium tracking-tight">
            Generate Content
          </h1>
          <p className="font-mono text-sm text-text-secondary mt-1">
            Enter a topic and select platforms to generate AI-powered social media posts.
          </p>
        </div>

        <div className="rounded-card border border-border bg-background p-6">
          <label className="font-mono text-[11px] text-text-secondary uppercase tracking-wider block mb-2">
            Topic or URL
          </label>
          <div className="flex gap-3">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Enter a topic, blog URL, or paste your content..."
              className="flex-1 rounded-control border border-border bg-background px-4 py-3 font-mono text-sm text-text-primary placeholder:text-text-secondary/50 outline-none focus:border-primary transition-colors"
            />
            <button
              onClick={handleGenerate}
              disabled={loading || !topic.trim() || selected.length === 0}
              className="rounded-control bg-primary px-6 py-3 font-mono text-sm font-semibold text-white uppercase tracking-wider hover:bg-primary/90 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? "Generating..." : "Generate"}
            </button>
          </div>

          <div className="mt-6">
            <p className="font-mono text-[11px] text-text-secondary uppercase tracking-wider mb-3">
              Target Platforms
            </p>
            <div className="flex flex-wrap gap-3">
              {allPlatforms.map((platform) => {
                const active = selected.includes(platform.id);
                return (
                  <button
                    key={platform.id}
                    onClick={() => togglePlatform(platform.id)}
                    className={`flex items-center gap-2 rounded-pill border px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors ${
                      active
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border text-text-secondary hover:border-text-secondary"
                    }`}
                  >
                    <span className={platform.color}>{platform.icon}</span>
                    {platform.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {loading && (
          <div className="rounded-card border border-border bg-background p-8 flex flex-col items-center gap-4">
            <div className="h-2 w-2 rounded-full bg-primary animate-ping" />
            <p className="font-mono text-sm text-text-secondary">
              Syncing neural pathways...
            </p>
            <div className="flex gap-1">
              {selected.map((p) => (
                <span
                  key={p}
                  className="font-mono text-[10px] text-text-secondary uppercase tracking-wider"
                >
                  {platformMeta[p].label}
                </span>
              ))}
            </div>
          </div>
        )}

        {error && (
          <div className="rounded-card border border-accent/50 bg-accent/5 p-5">
            <p className="font-mono text-sm text-accent font-semibold">Error</p>
            <p className="font-mono text-xs text-text-secondary mt-1">{error}</p>
            {error.includes("Ollama") && (
              <div className="mt-3 rounded-control border border-border bg-background p-3">
                <p className="font-mono text-[10px] text-text-secondary uppercase tracking-wider">
                  Quick fix
                </p>
                <code className="block font-mono text-xs text-text-primary mt-1">
                  ollama pull llama3.2
                </code>
              </div>
            )}
          </div>
        )}

        {results && results.length > 0 && (
          <div className="flex flex-col gap-6">
            <h2 className="font-sans text-text-primary text-xl font-medium tracking-tight">
              Generated Content
            </h2>
            {results.map((result) => {
              const meta = platformMeta[result.platform];
              return (
                <div
                  key={result.platform}
                  className="rounded-card border border-border bg-background overflow-hidden"
                >
                  <div className="flex items-center justify-between border-b border-border px-5 py-3">
                    <div className="flex items-center gap-2">
                      <span className={meta.color}>{meta.icon}</span>
                      <span className="font-mono text-sm font-semibold text-text-primary">
                        {meta.label}
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        const text = `${result.hook ? result.hook + "\n\n" : ""}${result.caption}\n\n${result.hashtags.join(" ")}`;
                        navigator.clipboard.writeText(text);
                      }}
                      className="font-mono text-[10px] text-text-secondary uppercase tracking-wider hover:text-primary transition-colors"
                    >
                      Copy
                    </button>
                  </div>

                  <div className="p-5 grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-4">
                    {result.hook && (
                      <div>
                        <p className="font-mono text-[10px] text-accent uppercase tracking-wider mb-1">
                          Hook
                        </p>
                        <p className="font-sans text-text-primary text-lg font-medium leading-snug">
                          {result.hook}
                        </p>
                      </div>
                    )}

                    <div>
                      <p className="font-mono text-[10px] text-text-secondary uppercase tracking-wider mb-1">
                        Caption
                      </p>
                      <p className="font-mono text-sm text-text-primary leading-relaxed whitespace-pre-wrap">
                        {result.caption}
                      </p>
                    </div>

                    {result.hashtags.length > 0 && (
                      <div>
                        <p className="font-mono text-[10px] text-text-secondary uppercase tracking-wider mb-1">
                          Hashtags
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {result.hashtags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-pill bg-primary/10 px-3 py-1 font-mono text-[11px] text-primary"
                            >
                              {tag.startsWith("#") ? tag : `#${tag}`}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {result.tips.length > 0 && (
                      <div>
                        <p className="font-mono text-[10px] text-text-secondary uppercase tracking-wider mb-1">
                          Pro Tips
                        </p>
                        <ul className="list-disc list-inside flex flex-col gap-1">
                          {result.tips.map((tip, i) => (
                            <li
                              key={i}
                              className="font-mono text-xs text-text-secondary"
                            >
                              {tip}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    </div>

                    <div>
                      <ImagePreview
                        platform={result.platform}
                        hook={result.hook || result.caption.slice(0, 100)}
                        caption={result.caption}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Shell>
  );
}
