"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/cn";

export function CodeBlock({
  code,
  language = "bash",
  showPrompt = true,
  className,
}: {
  code: string;
  language?: string;
  showPrompt?: boolean;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };
  return (
    <div className={cn("group/code relative", className)}>
      <pre className="terminal overflow-x-auto">
        <code data-language={language}>
          {showPrompt ? (
            <>
              <span className="prompt">$ </span>
              {code}
            </>
          ) : (
            code
          )}
        </code>
      </pre>
      <button
        type="button"
        onClick={onCopy}
        className="copy-button absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-md border border-border bg-card text-muted opacity-0 hover:text-foreground"
        aria-label="Kopieer code"
      >
        {copied ? <Check className="h-3.5 w-3.5 text-accent" /> : <Copy className="h-3.5 w-3.5" />}
      </button>
    </div>
  );
}
