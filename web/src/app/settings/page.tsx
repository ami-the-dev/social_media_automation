"use client";

import { useState } from "react";
import Shell from "@/components/layout/Shell";
import BrandKitEditor from "@/components/brand/BrandKitEditor";

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const sections = [
    { id: "brand-kit", title: "Brand Kit", description: "Upload logo, set colors, and choose fonts." },
    { id: "accounts", title: "Platform Accounts", description: "Connect LinkedIn, Instagram, and YouTube accounts." },
    { id: "api-keys", title: "API Keys", description: "Manage LLM and image generation API credentials." },
    { id: "sources", title: "Royalty-Free Sources", description: "Configure preferred stock asset providers." },
  ];

  return (
    <Shell>
      <div className="flex flex-col gap-6 max-w-3xl">
        <div>
          <h1 className="font-sans text-text-primary text-3xl font-medium tracking-tight">
            Settings
          </h1>
          <p className="font-mono text-sm text-text-secondary mt-1">
            Configure brand identity, platform accounts, and API keys.
          </p>
        </div>

        {sections.map((section) => (
          <div key={section.id}>
            <button
              onClick={() =>
                setActiveSection(activeSection === section.id ? null : section.id)
              }
              className="w-full rounded-card border border-border bg-background p-5 flex items-center justify-between hover:border-primary/50 transition-colors text-left"
            >
              <div>
                <p className="font-mono text-sm font-semibold text-text-primary">
                  {section.title}
                </p>
                <p className="font-mono text-xs text-text-secondary mt-0.5">
                  {section.description}
                </p>
              </div>
              <span className="font-mono text-xs text-text-secondary uppercase tracking-wider">
                {activeSection === section.id ? "Close" : "Configure"}
              </span>
            </button>

            {activeSection === section.id && (
              <div className="mt-3">
                {section.id === "brand-kit" && <BrandKitEditor />}
                {section.id !== "brand-kit" && (
                  <div className="rounded-card border border-border bg-background p-6">
                    <p className="font-mono text-sm text-text-secondary">
                      {section.id === "accounts" && "Platform account integration coming in a future phase."}
                      {section.id === "api-keys" && "API key management coming in a future phase."}
                      {section.id === "sources" && "Royalty-free source configuration coming in a future phase."}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </Shell>
  );
}
