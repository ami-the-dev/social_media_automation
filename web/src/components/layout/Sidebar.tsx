"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Dashboard", href: "/", icon: "◆" },
  { label: "Generate", href: "/generate", icon: "▣" },
  { label: "Settings", href: "/settings", icon: "⚙" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 shrink-0 border-r border-border bg-background flex flex-col">
      <div className="flex items-center gap-3 px-6 pt-6 pb-8">
        <span className="text-primary text-2xl">◈</span>
        <span className="font-sans text-text-primary text-lg font-medium tracking-tight">
          Aether Nexus
        </span>
      </div>

      <nav className="flex flex-col gap-1 px-3">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-control px-4 py-2.5 text-sm transition-colors ${
                active
                  ? "bg-primary/10 text-primary font-semibold"
                  : "text-text-secondary hover:bg-border/30 hover:text-text-primary"
              }`}
            >
              <span className="text-base w-5 text-center">{item.icon}</span>
              <span className="font-mono text-xs tracking-wide uppercase">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto px-6 py-6">
        <div className="rounded-card border border-border bg-background p-4">
          <p className="font-mono text-[10px] text-text-secondary uppercase tracking-wider">
            Syncing clusters
          </p>
          <p className="font-mono text-[10px] text-text-secondary mt-1">
            128 Tesseract Cores
          </p>
          <p className="font-mono text-[10px] text-text-secondary">
            4,096 Quantum Threads
          </p>
        </div>
      </div>
    </aside>
  );
}
