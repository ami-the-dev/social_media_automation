"use client";

export default function Header() {
  return (
    <header className="flex items-center justify-between border-b border-border bg-background px-6 py-3">
      <div className="flex items-center gap-4">
        <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
        <span className="font-mono text-[11px] text-text-secondary uppercase tracking-widest">
          Neural Pathway Active
        </span>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 rounded-pill border border-border px-3 py-1.5">
          <span className="font-mono text-[10px] text-text-secondary uppercase">
            Colossus
          </span>
          <span className="h-4 w-px bg-border" />
          <span className="font-mono text-[10px] text-text-secondary">v1.0</span>
        </div>
        <div className="h-7 w-7 rounded-full bg-primary/20 flex items-center justify-center text-primary font-mono text-xs font-bold">
          AN
        </div>
      </div>
    </header>
  );
}
