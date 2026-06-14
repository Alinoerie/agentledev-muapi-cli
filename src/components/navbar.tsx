"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { Terminal, Github } from "lucide-react";

const links = [
  { href: "/commands", label: "Commando's" },
  { href: "/models", label: "Modellen" },
  { href: "/for-agents", label: "Voor agents" },
  { href: "/mcp", label: "MCP" },
  { href: "/install", label: "Install" },
];

export function Navbar() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2 font-mono text-sm font-semibold tracking-tight">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-accent text-accent-fg">
            <Terminal className="h-4 w-4" />
          </span>
          <span>muapi</span>
          <span className="text-muted">/cli</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const active = pathname === l.href || pathname.startsWith(l.href + "/");
            return (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "rounded-md px-3 py-1.5 text-sm transition-colors",
                  active ? "text-foreground" : "text-muted hover:text-foreground"
                )}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="https://github.com/SamurAIGPT/muapi-cli"
            target="_blank"
            rel="noreferrer"
            className="grid h-8 w-8 place-items-center rounded-md text-muted hover:text-foreground"
            aria-label="Source op GitHub"
          >
            <Github className="h-4 w-4" />
          </Link>
          <Link
            href="/install"
            className="rounded-md bg-accent px-3 py-1.5 text-sm font-medium text-accent-fg hover:opacity-90"
          >
            Installeren
          </Link>
        </div>
      </div>
    </header>
  );
}
