# STACK — muapi-cli (web4lane)

## Build target

A single-page (or thin multi-page) **marketing + install + docs** site
for the `muapi` CLI. The CLI itself is the deliverable (PyPI + npm
wrapper around a Typer/Rich/httpx Python package); the site sells the
workflow to Dutch-speaking developers and shows them how to wire the
CLI into agentic pipelines and MCP clients. No hosted CLI playground,
no in-browser generation. The site is a static, content-driven surface.

Lane = `web4lane` because:
- The product is **agent-first, not browser-first** — primary user is
  an AI engineer or automation builder, not a SaaS shopper.
- The site is mostly **docs + install tabs + code blocks** — no
  complex state, no checkout, no auth.
- The deliverable is a **port of a CLI tool's marketing site**, not a
  from-scratch SaaS.

## Runtime (lane default, locked by web4lane AGENTS.md)

- **Next.js 16 (App Router)** with TypeScript.
- **Tailwind CSS v4** + **shadcn/ui** primitives.
- **Bun** as package manager and runtime (`bun install`, `bun run dev`).
- **Vercel adapter** — `vercel.json` or default Next.js preset.
- **No GSAP, no Framer Motion** unless the design genuinely needs it.
  The source has zero motion; this is a docs site, not a portfolio.
  If the brand calls for tasteful scroll-driven micro-motion on the
  hero (e.g. typewriter on the `muapi run` command), add `gsap` +
  `gsap-react` per skill list — but keep it under 3 animated nodes.
- **No backend, no DB, no API routes beyond a possible `/api/mcp-proxy`
  for the hosted MCP demo** (matches muapi-mcp-server's pattern).
- **Static export** is the default. ISR only if we need to embed the
  live OpenAPI model catalog with a daily revalidate.

## Source stack (referenced, not rebuilt)

The site documents these source components — they are NOT rebuilt
in Next.js. They are upstream artifacts the user installs separately.

- **Python 3.9+** — `pyproject.toml` requires `>=3.9`. Do not bump in
  the site copy.
- **typer ≥ 0.12.0** — CLI framework.
- **rich ≥ 13.0.0** — terminal output, tables, JSON, panels.
- **httpx ≥ 0.27.0** — HTTP client (sync + async).
- **keyring ≥ 24.0.0** — OS keychain for API key storage.
- **MCP stdio server** — `muapi/commands/mcp_server.py`, 19 tools.
- **npm wrapper** — `npm/` ships a Node wrapper that installs the
  Python package and exposes the `muapi` binary. Preferred install
  per README: `npm install -g muapi-cli` (no Python required).
- **Hosted MCP** — `https://api.muapi.ai/mcp` (Streamable HTTP
  transport). The site links to this; we don't run a copy.

## File layout (web4lane convention)

```
sites/muapi-cli/
├── BRIEF.md                  # this build's brief (done)
├── DUTCHIFY.md               # this build's NL deltas (done)
├── STACK.md                  # this file
├── package.json
├── next.config.ts
├── tsconfig.json
├── tailwind.config.ts        # (or v4 inline)
├── app/
│   ├── layout.tsx
│   ├── page.tsx              # hero + install tabs + 3-card value
│   ├── modellen/page.tsx     # model catalog (live OpenAPI)
│   ├── commando's/page.tsx   # command reference index
│   ├── commando's/[...slug]/page.tsx  # per-command detail
│   ├── voor-agenten/page.tsx # MCP + JSON + exit codes
│   ├── documentatie/page.tsx
│   └── api/
│       └── openapi/route.ts  # ISR proxy to live OpenAPI
├── components/
│   ├── hero.tsx
│   ├── install-tabs.tsx
│   ├── command-block.tsx
│   ├── model-card.tsx
│   ├── mcp-config-snippet.tsx
│   └── exit-code-table.tsx
├── lib/
│   ├── models.ts             # fetches + caches OpenAPI
│   └── snippets.ts           # MCP config snippets
└── public/
    └── og.png
```

Pages are Dutch slugged. `commando's` uses the apostrophe (correct
Dutch). Next.js App Router handles UTF-8 paths fine; verify the
vercel adapter doesn't URL-encode them away.

## npm vs pip install copy

The source README prefers npm. The site follows the same preference
because:
1. `npx muapi-cli` requires zero Python knowledge.
2. The npm wrapper handles `pip install muapi-cli` as a postinstall
   step (see `npm/scripts/install.js`) — the user only ever sees npm.
3. Dutch Windows users are more likely to have Node than Python 3.9+.

`pip` / `pipx` is shown as a secondary tab. `pipx` is preferred over
`pip install --user` for Python users because it isolates the
package and exposes the `muapi` binary on PATH.

## MCP client config snippets (verbatim, on the "Voor agenten" page)

The 4 client configs from the README must appear as copy-paste-ready
fenced blocks. All values verbatim — Dutch is in the surrounding
copy, not in the config body.

| Client | Config file | Verbose? |
|--------|------------|----------|
| Claude Code | `claude mcp add` CLI invocation | No, one-liner |
| Cursor | `~/.cursor/mcp.json` | Yes, full JSON |
| Windsurf | `~/.codeium/windsurf/mcp_config.json` | Yes, full JSON |
| Claude Desktop | `~/Library/Application Support/Claude/claude_desktop_config.json` | Yes, full JSON |

Plus: hosted `https://api.muapi.ai/mcp` URL is the same in all four —
show it once in a callout, reference it from each snippet.

## Determinism gaps to flag (carry-over from BRIEF)

- Source `__init__.py` version (0.2.0) ≠ `pyproject.toml` version
  (0.2.5). The site shows the **published** version, not the source
  one. Pin from PyPI/npm at build time; do not hand-edit.
- Model alias → endpoint slug maps live in source. Site pulls from
  the live OpenAPI, not from a hand-curated table. ISR cache TTL 24h
  is fine — the catalog doesn't move minute-to-minute.
- `muapi run <model> -h` requires network (fetches live OpenAPI).
  If `api.muapi.ai` is down, the command falls through to Typer's
  generic help. The site never promises offline help for `run -h`.
- The README's "Related Projects" section links to
  `Anil-matcha/Open-Generative-AI` (GUI sibling). The NL site does
  NOT link to or recreate that — it's a separate product.
- Semantic exit codes (3, 4, 5, 6, 7, 8) are part of the agent
  contract. The site's "Voor agenten" page reproduces them
  verbatim. Do not renumber, do not "complete" the sequence (note:
  no 2, no 9+; the source deliberately skips).
- Source has no `LICENSE` file. The site ships its own `LICENSE`
  (MIT text) in the project root. Not in `app/` — Vercel ignores it
  by default; ship in repo root for the source code anyway.

## Things this build does NOT include

- A hosted CLI playground where users can type a prompt and see
  generation. Out of scope — would need a Next.js API route that
  proxies to `https://api.muapi.ai/api/v1/...` with the user's key,
  and that's a real security surface (CORS, key handling, abuse).
  Future lane if requested.
- A real-time model catalog browser with "try this model" buttons.
  Same reason as above.
- Self-hosted MCP server maintenance. We link to
  `github.com/SamurAIGPT/muapi-mcp-server`, we don't run a copy.
- Discord/Telegram/community widget. The source has none.
- Pricing page. The CLI is free; credits are managed at muapi.ai.
  A "Pricing" nav item would mislead.
- Blog. Source has no blog. No blog.
- A "Compare to other CLI tools" mega-table. Source makes no such
  claim. The CLI speaks for itself.

## Vercel project

- **Team:** `agentle` (Vercel account `alinoerie-3902`).
- **Project name:** `agentledev-muapi-cli` (per the `agentledev-`
  prefix convention in web-dev AGENTS.md).
- **Custom domain:** TBD. Suggest `muapi-cli.nl` or
  `cli.muapi.nl` if the user wants. Buy via Vercel Domains only
  after Ali's 👍 in thread.
- **Branch:** `main` → production. Preview deploys on every PR.

## Env vars (Vercel project)

None required for the static site. If we add the optional
`/api/openapi` ISR proxy:

- `MUAPI_API_KEY` — to fetch private endpoints (probably not needed;
  the public OpenAPI doesn't require auth). If used, scope to a
  no-spend, read-only test key.

## Verification

- `bun install` resolves without peer-dep errors.
- `bun run dev` boots in <3s, no console errors.
- `bun run build` succeeds. Static export or Node runtime — pick
  based on whether `/api/openapi` is ISR'd or build-time.
- `bun run lint` and `bun run typecheck` clean.
- Lighthouse: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95, Best
  Practices ≥ 95. The site is mostly text + code blocks; should hit
  these without effort.
- Spot-check 5 random pages render Dutch correctly (lang="nl", no
  untranslated strings).
- All `muapi …` commands in code blocks match source verbatim
  (case-sensitive, flag order, no typos).
- The "Voor agenten" page's exit code table matches source verbatim
  (0, 1, 3, 4, 5, 6, 7, 8 — note the gaps).
- `bunx critique --web "muapi-cli — NL marketing site"` after first
  deploy; share URL in #web-dev thread.
