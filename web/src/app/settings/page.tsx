import Shell from "@/components/layout/Shell";

export default function SettingsPage() {
  return (
    <Shell>
      <div className="flex flex-col gap-6 max-w-2xl">
        <div>
          <h1 className="font-sans text-text-primary text-3xl font-medium tracking-tight">
            Settings
          </h1>
          <p className="font-mono text-sm text-text-secondary mt-1">
            Configure brand identity, platform accounts, and API keys.
          </p>
        </div>

        {[
          {
            title: "Brand Kit",
            description: "Upload logo, set colors, and choose fonts.",
          },
          {
            title: "Platform Accounts",
            description: "Connect LinkedIn, Instagram, and YouTube accounts.",
          },
          {
            title: "API Keys",
            description: "Manage LLM and image generation API credentials.",
          },
          {
            title: "Royalty-Free Sources",
            description: "Configure preferred stock asset providers.",
          },
        ].map((section) => (
          <div
            key={section.title}
            className="rounded-card border border-border bg-background p-5 flex items-center justify-between"
          >
            <div>
              <p className="font-mono text-sm font-semibold text-text-primary">
                {section.title}
              </p>
              <p className="font-mono text-xs text-text-secondary mt-0.5">
                {section.description}
              </p>
            </div>
            <button className="rounded-control border border-border px-4 py-2 font-mono text-xs text-text-secondary uppercase tracking-wider hover:border-primary hover:text-primary transition-colors">
              Configure
            </button>
          </div>
        ))}
      </div>
    </Shell>
  );
}
