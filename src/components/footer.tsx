import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-4">
        <div>
          <div className="font-mono text-sm font-semibold">muapi /cli</div>
          <p className="mt-2 text-sm text-muted">
            De officiële CLI voor muapi.ai. Open source onder MIT.
          </p>
        </div>
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-muted">Product</div>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/install" className="hover:text-foreground">Installeren</Link></li>
            <li><Link href="/commands" className="hover:text-foreground">Commando&apos;s</Link></li>
            <li><Link href="/models" className="hover:text-foreground">Modellen</Link></li>
            <li><Link href="/mcp" className="hover:text-foreground">MCP</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-muted">Voor agents</div>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/for-agents" className="hover:text-foreground">JSON + jq</Link></li>
            <li><Link href="/for-agents#exit-codes" className="hover:text-foreground">Exit codes</Link></li>
            <li><Link href="/mcp" className="hover:text-foreground">MCP-integratie</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-muted">Bron</div>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href="https://github.com/SamurAIGPT/muapi-cli" target="_blank" rel="noreferrer" className="hover:text-foreground">
                github.com/SamurAIGPT/muapi-cli
              </a>
            </li>
            <li>
              <a href="https://api.muapi.ai/mcp" target="_blank" rel="noreferrer" className="hover:text-foreground">
                api.muapi.ai/mcp
              </a>
            </li>
            <li>
              <a href="https://muapi.ai" target="_blank" rel="noreferrer" className="hover:text-foreground">
                muapi.ai
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-6 py-5 text-xs text-muted md:flex-row md:items-center">
          <div>
            Bron: <a href="https://github.com/SamurAIGPT/muapi-cli" className="hover:text-foreground" target="_blank" rel="noreferrer">github.com/SamurAIGPT/muapi-cli</a> · MIT · Copyright (c) SamurAIGPT / Anil Matcha
          </div>
          <div>Een product van Alisionary&apos;s AI-studio.</div>
        </div>
      </div>
    </footer>
  );
}
