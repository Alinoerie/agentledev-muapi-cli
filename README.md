# agentledev-muapi-cli

NL marketing site for [muapi-cli](https://github.com/SamurAIGPT/muapi-cli) — the
official CLI for [muapi.ai](https://muapi.ai). One binary for the whole generative
media catalog, with agent-first JSON output and MCP integration.

The CLI itself is not built here. This site is the install + docs + MCP-config
surface in Dutch. Install the CLI separately:

```bash
npm install -g muapi-cli
```

## Stack

- Next.js 16 (App Router) + TypeScript + Tailwind 4
- Static-rendered marketing site (no DB, no auth, no billing)
- `/api/health` + `/api/supabase-health` for runtime checks

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Hero, install tabs, 4-step quickstart, agent pitch |
| `/install` | npm / pip / npx install + account creation |
| `/commands` | Searchable command reference (filters by `?q=` and `?g=`) |
| `/commands/[name]` | Per-command detail (options, examples, JSON variant) |
| `/models` | Model catalog (alias → endpoint-slug) |
| `/for-agents` | JSON, jq, exit codes, submit→poll, key rotation |
| `/mcp` | MCP config for Claude Code, Cursor, Windsurf, Claude Desktop |
| `/about` | License + credits |
| `/api/health` | Liveness probe |
| `/api/supabase-health` | Supabase reachability (uses `SUPABASE_*` env vars when set) |

## Environment

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | no | When set, `/api/supabase-health` connects |
| `SUPABASE_SERVICE_ROLE_KEY` | no | Service-role key (server only) |
| `SUPABASE_ANON_KEY` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` | no | Fallback for health probe |

The site is fully static and works without any env vars. Supabase is wired in
for future contact-form / analytics use, not for the current build.

## Development

```bash
bun install
bun run dev
```

## Build

```bash
bun run build
bun run start
```

## License

MIT. See `LICENSE`. Copyright (c) 2024 SamurAIGPT / Anil Matcha for the upstream
CLI; Alisionary for this NL port + site.
