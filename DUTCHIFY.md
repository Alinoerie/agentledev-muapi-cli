# DUTCHIFY — muapi-cli NL deltas

The muapi CLI source is **en-only by design** — every user-facing string
(help text, prompt, error, panel, table title) is hardcoded English in
`muapi/main.py` and `muapi/commands/*.py`. There is no i18n layer, no
`gettext`, no locale switch. The CLI ships as English and stays English.

This is **explicitly out of scope** for the build. The lane is `web4lane`
— a marketing + docs + install-guide site that *sells the workflow* in
Dutch. Dutch only exists on the web surface. The CLI itself is a binary
the user runs; it speaks English whether they're Dutch, German, or
Japanese.

## What IS Dutch (the only Dutch surface)

Every user-visible string on the NL site (`sites/muapi-cli/` after the
Next.js scaffold lands) is in Dutch. Concretely:

### 1. Site chrome + nav
- All nav labels, buttons, footer links in Dutch.
- "Documentation" → "Documentatie". "Examples" → "Voorbeelden". "Get
  started" → "Aan de slag". "Install" → "Installeren". "Pricing" →
  "Prijzen" (n/a — CLI is free, but if shown, in Dutch).
- Logo wordmark if any. Tagline in Dutch.
- Cookie/consent banner copy in Dutch (AVG-compliant).

### 2. Hero + value prop
- H1: "Genereer afbeeldingen, video en audio vanuit je terminal."
  (anchors to source tagline "generate images, videos, and audio from
  your terminal", translated freely, not literally.)
- Sub-headline: "Eén CLI voor 40+ generatieve modellen. Agent-first:
  JSON-output, jq-filters, semantische exit-codes, MCP-server."
- CTA primary: "Installeer via npm" / secondary: "Bekijk op GitHub".

### 3. Install tabs
Three tabs matching the source's three install paths, **but the
commands stay verbatim** — do NOT translate `npm install -g muapi-cli`.
The CLI binary is the same name in every locale.

| Tab | Label (NL) | Command (verbatim) |
|-----|-----------|-------------------|
| npm | "npm (aanbevolen)" | `npm install -g muapi-cli` |
| pip | "pip / pipx" | `pip install muapi-cli` |
| npx | "zonder installatie" | `npx muapi-cli --help` |

Below each: short Dutch explainer of when to pick that path. `pipx` is
recommended for Python users who want isolation; `npx` is recommended
for one-off use without polluting the global environment.

### 4. Quick start
Commands stay verbatim. **Inline Dutch annotations only.**

```bash
# Nieuwe gebruiker? Maak een account aan
muapi auth register --email jij@voorbeeld.nl --password "..."
muapi auth verify --email jij@voorbeeld.nl --otp 123456
muapi auth login --email jij@voorbeeld.nl --password "..."

# Of plak een bestaande API-sleutel
muapi auth configure --api-key "JOUW_SLEUTEL"

# Genereer — kies een gecureerd werkwoord…
muapi image generate "een cyberpunk-stad bij nacht" --model flux-dev
muapi video generate "een hond die op het strand rent" --model kling-master
muapi audio create "upbeat lo-fi hiphop om te studeren"

# …of draai een willekeurig model via endpoint-naam
muapi run flux-dev-image -p "een cyberpunk-stad bij nacht"
muapi run seedance-2-text-to-video -p "drone-opname boven besneeuwde bergen" -i duration=5

# Saldo controleren
muapi account balance

# Wachten op een lopende job
muapi predict wait <request_id>
```

The Dutch text alongside is instructional; the commands are inviolable
(source contract — they map to the actual binary).

### 5. Command reference
Every `muapi <verb>` page in the docs section has:
- Command name (verbatim, monospace, click-to-copy).
- Short Dutch description (1 sentence).
- Argument + flag table in Dutch. Flag names stay verbatim
  (`--output-json`, `--jq`, `--wait`, etc.).
- Example invocation with Dutch prompt text.

The 8 semantic exit codes get a dedicated page ("Voor agenten") that
reproduces them **verbatim** — the agent contract is en-by-source. Dutch
explanation only.

| Code | Meaning (EN) | Dutch description |
|------|-------------|-------------------|
| `0` | Success | Gelukt |
| `1` | General error | Algemene fout |
| `3` | Authentication error | Authenticatiefout (API-sleutel ontbreekt of ongeldig) |
| `4` | Rate limited | Te veel verzoeken — wacht en probeer opnieuw |
| `5` | Not found | Niet gevonden (model of resource bestaat niet) |
| `6` | Billing error | Facturatiefout (onvoldoende tegoed) |
| `7` | Timeout | Time-out (generatie duurde te lang) |
| `8` | Validation error | Validatiefout (input voldoet niet aan schema) |

### 6. MCP client config snippets
All `claude mcp add`, `mcp.json`, `claude_desktop_config.json` snippets
stay verbatim — these are literal config files the client reads. Dutch
surrounding text is fine, the JSON / command itself is en-by-spec.

The four client configs (Claude Code, Cursor, Windsurf, Claude Desktop)
each get a Dutch label and a Dutch one-liner explaining which client
they target. Verbatim config follows.

### 7. Model catalog page
- Model names (aliases) stay verbatim (`flux-dev`, `kling-master`,
  `suno`, `wan2.7`, etc.) — these are the keys users type in the CLI.
- Category labels in Dutch: "Afbeelding", "Video", "Audio",
  "Verbetering", "Bewerking".
- 1-line capability description in Dutch for each category.
- Per-model page (when shown): model name verbatim + 2-3 sentence
  Dutch description of what it does.
- **Catalog must pull from source's live OpenAPI** — do not hand-curate
  a different list (see STACK.md).

### 8. Error states + empty states
- 404: "Pagina niet gevonden. Terug naar de startpagina?"
- 500 / API down: "De muapi.ai API is tijdelijk niet bereikbaar.
  Probeer het zo opnieuw."
- Search no-results: "Geen resultaten voor '[query]'. Probeer een
  ander model of commando."
- Form errors: Dutch inline. Never translate technical field names
  (`api_key`, `request_id`).

### 9. SEO + meta
- `<html lang="nl">`.
- `<title>` in Dutch: "muapi CLI — genereer afbeeldingen, video en
  audio vanuit je terminal".
- Meta description in Dutch (max 160 chars).
- OpenGraph + Twitter cards with Dutch copy.
- `hreflang="nl"` self-reference.
- Canonical URL: `https://agentledev-<sitename>.vercel.app/`.

## What is NOT Dutch (intentional)

- **The CLI binary, its commands, flags, prompts, errors, tables.** EN
  by source. The user accepts that. Adding a Dutch flag/UI layer is a
  separate project (would need a Typer i18n patch + community PR upstream).
- **Code blocks.** Verbatim source. Translating `muapi auth register`
  to `muapi auth registreren` would break the install command.
- **Variable / config keys.** `MUAPI_API_KEY`, `MUAPI_BASE_URL`,
  `NO_COLOR`, `output`, `model.image` — these are read by the CLI
  binary, not by humans. Translating them breaks the binary.
- **Source model names.** Aliases and slugs are en. Dutch text
  describes what they do.
- **Log / debug strings** (stderr panels, spinners). EN. Not
  user-facing in a marketing sense.
- **This is a CLI deliverable, not a chat app.** Don't add a chatbot
  that translates CLI output to Dutch — would mislead users who then
  copy the Dutch text into their terminal and get errors.

## Determinism / acceptance

- Site loads with `lang="nl"`.
- Spot-check 5 random pages → all chrome / copy is Dutch.
- All `muapi …` invocations in code blocks match source verbatim
  (case-sensitive, flag order preserved).
- All env var names match source verbatim (`MUAPI_API_KEY`).
- MCP JSON snippets validate as JSON and match the source README.
- Exit code table numbers match source verbatim (0, 1, 3, 4, 5, 6, 7, 8
  — note no 2, no 9+; do not "complete" the sequence).
- No invented commands. No "in de Nederlandse versie" footnote. Dutch
  IS the version.

## NOT changed (architectural)

- CLI architecture (Typer + Rich + httpx + keyring). Untouched.
- npm wrapper / install flow. Untouched.
- MCP server code (`muapi/commands/mcp_server.py`). Untouched.
- Exit codes. Untouched.
- License (MIT, dual copyright Alisionary + SamurAIGPT). Untouched.
