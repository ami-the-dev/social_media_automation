"use client";

import { useState } from "react";
import type { Platform } from "@/lib/types";

interface ImagePreviewProps {
  platform: Platform;
  hook: string;
  caption?: string;
}

const platformNames: Record<Platform, string> = {
  linkedin: "LinkedIn Post",
  "instagram-reel": "Instagram Reel",
  "youtube-short": "YouTube Short",
  "youtube-long": "YouTube Thumbnail",
};

export default function ImagePreview({ platform, hook, caption }: ImagePreviewProps) {
  const [loaded, setLoaded] = useState(false);

  const params = new URLSearchParams({
    hook,
    platform,
    ...(caption ? { caption } : {}),
  });
  const imageUrl = `/api/generate-image?${params.toString()}`;

  const aspectRatio = platform === "linkedin" || platform === "youtube-long" ? "16/9" : "9/16";

  return (
    <div className="rounded-card border border-border bg-background overflow-hidden">
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
        <span className="font-mono text-[11px] text-text-secondary uppercase tracking-wider">
          {platformNames[platform]}
        </span>
        <a
          href={imageUrl}
          download={`${platform}-post.png`}
          className="font-mono text-[10px] text-text-secondary uppercase tracking-wider hover:text-primary transition-colors"
        >
          Download PNG
        </a>
      </div>

      <div className="relative" style={{ aspectRatio }}>
        {!loaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-background">
            <div className="h-2 w-2 rounded-full bg-primary animate-ping" />
          </div>
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl}
          alt={`${platform} preview`}
          className={`w-full h-full object-contain transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
          onLoad={() => setLoaded(true)}
        />
      </div>
    </div>
  );
}
