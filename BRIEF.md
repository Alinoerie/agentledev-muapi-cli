---
project: muapi-cli
slug: muapi-cli
source_repo: github.com/SamurAIGPT/muapi-cli
license: MIT
language: python
runtime: python-3.9+
framework: typer + rich + httpx (CLI tool, not web app)
lane: web4lane
status: brief
batch: 6/6
position: muapi-cli-catchup
---

# muapi-cli — Brief

## What it is
The official command-line interface for **muapi.ai** — a single binary
(`muapi` / `npx muapi-cli` / `pipx install muapi-cli`) that exposes the
full muapi.ai generative-media catalog (image, video, audio, enhance,
edit, upload, predict, models) plus a generic schema-driven `run`
command and an MCP server. Built agent-first: every command emits
structured JSON (`--output-json` / `-j`), supports `jq` filtering
(`--jq '.outputs[0]'`), uses **semantic exit codes** (3=auth, 4=rate
limit, 5=not found, 6=billing, 7=timeout, 8=validation), and works in
stdio MCP mode for Claude Desktop / VS Code / Cursor / Windsurf.

This is a **CLI deliverable, not a web SaaS** — the lane produces a
landing/marketing site for the CLI (install, quick start, command
reference, agent integration). The CLI itself ships as a PyPI + npm
wrapper; the NL site sells the workflow.

## What it does (CLI surface)
- **`muapi auth`** — `register`, `verify`, `login`, `forgot-password`,
  `reset-password`, `configure`, `whoami`, `logout`. API key stored in
  OS keychain via `keyring`.
- **`muapi account`** — `balance`, `topup --amount N` (Stripe checkout).
- **`muapi keys`** — `list`, `create --name`, `delete <id>`.
- **`muapi image`** — `generate <prompt>`, `edit <prompt> --image <url>`,
  `models`. 40+ aliases (`flux-dev`, `flux-kontext-pro`, `gpt4o`,
  `nano-banana-2`, `midjourney-v7`, `seedream-v4.5`, `qwen`, `wan2.7`,
  `grok`, `imagen4`, `reve`, `ideogram`, …) mapped to live OpenAPI
  endpoints.
- **`muapi video`** — `generate`, `from-image`, `models`. Aliases:
  `veo3`, `kling-master`, `wan2.7`, `seedance`, `hunyuan`, `runway`,
  `pixverse`, `vidu`, `minimax`, …
- **`muapi audio`** — `create` (Suno), `remix`, `extend`,
  `from-text` (MMAudio), `from-video`.
- **`muapi enhance`** — `upscale`, `bg-remove`, `face-swap`, `skin`,
  `colorize`, `ghibli`, `anime`, `extend`, `product-shot`, `erase
  --mask`.
- **`muapi edit`** — `effects`, `lipsync`, `dance`, `dress`,
  `clipping`.
- **`muapi run <model>`** — **schema-driven generic runner.** Fetches
  the live OpenAPI spec, prints per-model help (`-h`), accepts `-p`,
  `-i k=v`, `--input-file`, `--dry-run`. Covers the whole catalog,
  including models that don't have a curated verb.
- **`muapi predict result|wait <id>`** — status / poll until done.
- **`muapi upload file <path>`** — local file → hosted URL.
- **`muapi models list [--category video]`** — discoverable catalog.
- **`muapi config get|set|list`** — persistent defaults (`output`,
  `model.image`, `model.video`, `no_color`).
- **`muapi docs openapi|open`** — fetch spec or open Swagger UI.
- **`muapi mcp serve`** — **stdio MCP server, 19 tools.** Each
  generation endpoint becomes a structured MCP tool with JSON-Schema
  input, `outputSchema`, and `isError` signalling.
- **`muapi workflow …`** — build, run, and visualize multi-step AI
  workflows as an ASCII node graph.
- **Global flags** — `--wait/--no-wait`, `--output-json`/`-j`,
  `--jq`, `--download`/`-d`, `--no-color`.

## Agentic patterns (this is the differentiator)
- **Async submit → poll pattern.** Generation endpoints return
  `request_id` immediately; the CLI polls `/predictions/{id}/result`
  every 3s up to 10 min. Stdin-`'-'` works (`echo "prompt" | muapi
  image generate -`).
- **Pipe-safe JSON.** `muapi video generate "…" --no-wait -j --jq
  '.request_id' | tr -d '"'` for shell capture of the ID, then `muapi
  predict wait "$ID" -d ./out`.
- **Schema-driven.** `muapi run <model> -h` introspects the live
  OpenAPI spec, so it works for **any** model — including ones that
  don't have a curated verb yet.
- **MCP dual transport.** Hosted `https://api.muapi.ai/mcp` (HTTP) and
  local `muapi mcp serve` (stdio). Same 19 tools in both.
- **Semantic exit codes** so agents can `case "$?"` without parsing
  stderr.

## Who it's for
- AI engineers / automation builders piping generation into CI/CD,
  content pipelines, and agent loops.
- Indie hackers / agencies that need a single CLI for 40+ models
  without juggling 40 SaaS dashboards.
- MCP / agentic power users: every model is a tool call away.
- Creator tools / scripts that need `--output-json` + `--jq` for
  pipeline composition.

## Conversion event
GitHub star → `npm install -g muapi-cli` → `muapi auth register` →
first successful generation → credit topup (Stripe). The primary
conversion is `muapi account topup --amount N --no-open` succeeding
in an agent loop, not a human checkout.

## Out of scope (do not invent)
- Web UI. Source is CLI only. NL site is a marketing surface, not a
  hosted CLI playground.
- Self-hosted MCP server. Source README links to
  `SamurAIGPT/muapi-mcp-server`; we don't ship or maintain that
  separate repo.
- New model integrations beyond what the source OpenAPI exposes. The
  catalog is the catalog.
- Custom fine-tuning UI. Source proxies to muapi.ai; no fine-tune.
- Team seats / org accounts. Single-user, single-API-key.
- Email/password account mgmt UI. Source has CLI commands; no web
  surface needed.
- Discord/Telegram bot. Source is CLI + MCP only.
- i18n on the CLI itself. CLI strings stay EN. NL site is the only
  Dutch surface.

## Tech stack (locked by source)
- **Python 3.9+** — `pyproject.toml` requires `>=3.9`. Hatchling build
  backend.
- **typer ≥ 0.12.0** — CLI framework (built on Click).
- **rich ≥ 13.0.0** — terminal rendering, tables, spinners, JSON.
- **httpx ≥ 0.27.0** — sync + async HTTP client.
- **keyring ≥ 24.0.0** — OS keychain storage of API keys.
- **MCP** — stdio MCP server in `muapi/commands/mcp_server.py`. The
  site references the hosted MCP at `https://api.muapi.ai/mcp` and the
  stdio `muapi mcp serve` mode.
- **npm wrapper** — `npm/` directory ships a Node wrapper that
  installs the Python package and exposes the `muapi` binary. The
  preferred install per README is `npm install -g muapi-cli` (no
  Python required for end users).
- **PyInstaller** — optional dev dep for native binaries per platform
  (referenced in `cli_entry.py`).

## Lane stack (web4lane default)
- **Next.js 16 (App Router) + TypeScript + Tailwind + shadcn/ui** —
  per lane AGENTS.md. Single-page marketing site with code blocks,
  model catalog, install tabs, MCP client config snippets.
- **Bun** runtime, Vercel adapter.
- **No GSAP** unless the design calls for it — the source has no
  motion; this is a docs/marketing site.
- **No backend, no DB.** The site is static-rendered. The CLI does
  the actual work; the site just describes + links to GitHub/npm/MCP.
- **Embed the live muapi OpenAPI spec** on the `/models` page via
  static fetch at build time (or ISR), so model list is never stale.

## Determinism gaps to flag
- The `model alias → endpoint slug` maps in `muapi/commands/image.py`,
  `video.py`, etc. are the source of truth. NL site must not
  hardcode a different model list — pull from the source's command
  modules or the live OpenAPI.
- `BASE_URL` in `muapi/config.py` is the upstream muapi.ai API root.
  NL site must link to `https://api.muapi.ai/mcp` (hosted MCP) and
  `https://api.muapi.ai` (API base), not invented hosts.
- Source version `0.2.0` (`muapi/__init__.py`) vs `0.2.5` declared in
  `pyproject.toml` — the build script writes the wheel version from
  `pyproject.toml`, so `muapi version` and the installed package
  differ by minor. NL site shows the npm/PyPI published version,
  not the source `__init__`.
- Semantic exit codes (3, 4, 5, 6, 7, 8) are part of the agent
  contract. The NL site's "for agents" section must reproduce them
  verbatim — don't renumber.
- `muapi run <model> -h` requires network access to fetch the live
  OpenAPI. If the API is down, the command falls through to Typer's
  generic help. The NL site's quickstart must not promise offline
  help.
- The source has no `LICENSE` file. The README claims MIT, copyright
  SamurAIGPT / Anil Matcha. NL port ships its own `LICENSE` (MIT text
  + dual copyright).

## License
- MIT per source `pyproject.toml` (`license = { text = "MIT" }`).
- No `LICENSE` file in source repo. Lane ships one in the site root.
- No attribution required beyond the MIT notice. NL marketing does
  not need "Powered by SamurAIGPT" — MIT permits omission.
- Copyright (c) 2024 SamurAIGPT / Anil Matcha for the source;
  Alisionary for the NL port modifications.
