"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

const variants = {
  image: "border-emerald-500/30 bg-emerald-500/5 text-emerald-300",
  video: "border-amber-500/30 bg-amber-500/5 text-amber-300",
  audio: "border-fuchsia-500/30 bg-fuchsia-500/5 text-fuchsia-300",
  enhance: "border-sky-500/30 bg-sky-500/5 text-sky-300",
  edit: "border-rose-500/30 bg-rose-500/5 text-rose-300",
};

export function Tabs<T extends string>({
  tabs,
  defaultValue,
  className,
}: {
  tabs: { value: T; label: string; content: React.ReactNode }[];
  defaultValue: T;
  className?: string;
}) {
  const [active, setActive] = useState<T>(defaultValue);
  return (
    <div className={cn("w-full", className)}>
      <div className="flex flex-wrap gap-1 border-b border-border" role="tablist">
        {tabs.map((t) => (
          <button
            key={t.value}
            type="button"
            onClick={() => setActive(t.value)}
            role="tab"
            aria-selected={active === t.value}
            className={cn(
              "rounded-t-md px-4 py-2 text-sm font-medium transition-colors",
              active === t.value
                ? "border border-b-0 border-border bg-card text-foreground"
                : "text-muted hover:text-foreground"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="border border-t-0 border-border bg-card p-5">
        {tabs.map((t) => (
          <div key={t.value} hidden={active !== t.value}>
            {t.content}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Pill({
  children,
  variant = "image",
  className,
}: {
  children: React.ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
