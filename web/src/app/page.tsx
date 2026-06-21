import Shell from "@/components/layout/Shell";

export default function DashboardPage() {
  return (
    <Shell>
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h1 className="font-sans text-text-primary text-3xl font-medium tracking-tight">
            Dashboard
          </h1>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] text-text-secondary uppercase tracking-wider">
              3 platforms active
            </span>
            <span className="h-2 w-2 rounded-full bg-accent" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Posts Generated", value: "0", color: "text-primary" },
            { label: "Scheduled", value: "0", color: "text-accent" },
            { label: "Platforms", value: "4", color: "text-text-primary" },
            { label: "Credits Used", value: "0", color: "text-text-secondary" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-card border border-border bg-background p-5"
            >
              <p className="font-mono text-[11px] text-text-secondary uppercase tracking-wider">
                {stat.label}
              </p>
              <p
                className={`font-sans text-4xl font-medium tracking-tight mt-2 ${stat.color}`}
              >
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-card border border-border bg-background p-6">
          <h2 className="font-sans text-text-primary text-xl font-medium tracking-tight mb-4">
            Recent Activity
          </h2>
          <div className="flex items-center justify-center py-12">
            <p className="font-mono text-sm text-text-secondary">
              No posts generated yet.{" "}
              <a
                href="/generate"
                className="text-primary underline underline-offset-4"
              >
                Create your first post
              </a>
            </p>
          </div>
        </div>
      </div>
    </Shell>
  );
}
