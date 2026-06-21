"use client";

import { useEffect, useState } from "react";
import type { BrandKit } from "@/lib/types";

const FONT_OPTIONS = [
  { value: "Inter", label: "Inter" },
  { value: "Space Mono", label: "Space Mono" },
  { value: "JetBrains Mono", label: "JetBrains Mono" },
  { value: "DM Sans", label: "DM Sans" },
  { value: "Plus Jakarta Sans", label: "Plus Jakarta Sans" },
];

export default function BrandKitEditor() {
  const [kit, setKit] = useState<BrandKit | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetch("/api/brand-kit")
      .then((r) => r.json())
      .then(setKit);
  }, []);

  const update = (key: keyof BrandKit, value: string) => {
    setKit((prev) => (prev ? { ...prev, [key]: value } : prev));
  };

  const handleSave = async () => {
    if (!kit) return;
    setSaving(true);
    try {
      const res = await fetch("/api/brand-kit", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(kit),
      });
      if (res.ok) {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const form = new FormData();
      form.append("logo", file);
      const res = await fetch("/api/upload/logo", { method: "POST", body: form });
      const data = await res.json();
      if (data.url) {
        update("logoPath", data.url);
      }
    } finally {
      setUploading(false);
    }
  };

  const handleRemoveLogo = () => {
    update("logoPath", "");
  };

  if (!kit) {
    return (
      <div className="rounded-card border border-border bg-background p-6">
        <p className="font-mono text-sm text-text-secondary">Loading brand kit...</p>
      </div>
    );
  }

  return (
    <div className="rounded-card border border-border bg-background p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-sans text-text-primary text-xl font-medium tracking-tight">
          Brand Kit
        </h2>
        <button
          onClick={handleSave}
          disabled={saving}
          className="rounded-control bg-primary px-5 py-2 font-mono text-xs font-semibold text-white uppercase tracking-wider hover:bg-primary/90 disabled:opacity-40 transition-colors"
        >
          {saving ? "Saving..." : saved ? "Saved!" : "Save"}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-4">
          <div>
            <label className="font-mono text-[10px] text-text-secondary uppercase tracking-wider block mb-1.5">
              Brand Name
            </label>
            <input
              type="text"
              value={kit.brandName}
              onChange={(e) => update("brandName", e.target.value)}
              className="w-full rounded-control border border-border bg-background px-3 py-2 font-mono text-sm text-text-primary outline-none focus:border-primary transition-colors"
            />
          </div>

          <div>
            <label className="font-mono text-[10px] text-text-secondary uppercase tracking-wider block mb-1.5">
              Primary Color
            </label>
            <div className="flex gap-3 items-center">
              <input
                type="color"
                value={kit.primaryColor}
                onChange={(e) => update("primaryColor", e.target.value)}
                className="h-10 w-10 rounded-control border border-border bg-transparent cursor-pointer"
              />
              <input
                type="text"
                value={kit.primaryColor}
                onChange={(e) => update("primaryColor", e.target.value)}
                className="flex-1 rounded-control border border-border bg-background px-3 py-2 font-mono text-sm text-text-primary outline-none focus:border-primary transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="font-mono text-[10px] text-text-secondary uppercase tracking-wider block mb-1.5">
              Accent Color
            </label>
            <div className="flex gap-3 items-center">
              <input
                type="color"
                value={kit.accentColor}
                onChange={(e) => update("accentColor", e.target.value)}
                className="h-10 w-10 rounded-control border border-border bg-transparent cursor-pointer"
              />
              <input
                type="text"
                value={kit.accentColor}
                onChange={(e) => update("accentColor", e.target.value)}
                className="flex-1 rounded-control border border-border bg-background px-3 py-2 font-mono text-sm text-text-primary outline-none focus:border-primary transition-colors"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <label className="font-mono text-[10px] text-text-secondary uppercase tracking-wider block mb-1.5">
              Display Font
            </label>
            <select
              value={kit.fontDisplay}
              onChange={(e) => update("fontDisplay", e.target.value)}
              className="w-full rounded-control border border-border bg-background px-3 py-2 font-mono text-sm text-text-primary outline-none focus:border-primary transition-colors"
            >
              {FONT_OPTIONS.map((f) => (
                <option key={f.value} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="font-mono text-[10px] text-text-secondary uppercase tracking-wider block mb-1.5">
              Body Font
            </label>
            <select
              value={kit.fontBody}
              onChange={(e) => update("fontBody", e.target.value)}
              className="w-full rounded-control border border-border bg-background px-3 py-2 font-mono text-sm text-text-primary outline-none focus:border-primary transition-colors"
            >
              {FONT_OPTIONS.map((f) => (
                <option key={f.value} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="font-mono text-[10px] text-text-secondary uppercase tracking-wider block mb-1.5">
              Logo
            </label>
            {kit.logoPath ? (
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={kit.logoPath}
                  alt="Brand logo"
                  className="h-12 w-12 rounded-control border border-border object-contain bg-background"
                />
                <button
                  onClick={handleRemoveLogo}
                  className="font-mono text-[10px] text-accent uppercase tracking-wider hover:underline"
                >
                  Remove
                </button>
              </div>
            ) : (
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-control border border-border px-4 py-2 font-mono text-xs text-text-secondary hover:border-primary hover:text-primary transition-colors">
                {uploading ? "Uploading..." : "Upload Logo"}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="hidden"
                />
              </label>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
