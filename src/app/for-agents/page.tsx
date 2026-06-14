import { CodeBlock } from "@/components/code-block";
import { EXIT_CODES } from "@/lib/source-data";

export default function ForAgentsPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <div className="text-xs font-mono text-muted">/for-agents</div>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">Voor agents</h1>
      <p className="mt-3 text-muted">
        Alles wat je nodig hebt om muapi-cli vanuit een script, agent of CI-job aan te sturen.
        Pipe-safe JSON, deterministische exit codes, submit→poll-patroon.
      </p>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight">--output-json + --jq</h2>
        <p className="mt-2 text-muted">
          Elk commando ondersteunt <code>--output-json</code> (alias <code>-j</code>) en
          een <code>--jq</code>-filter. Zo vang je IDs en URLs in één regel.
        </p>
        <div className="mt-4">
          <CodeBlock
            showPrompt={false}
            code={`# Request id uit een async submit
REQUEST_ID=$(muapi video generate "een hond op het strand" \\
  --model kling-master --no-wait \\
  --output-json --jq '.request_id' | tr -d '"')

# Eerste output URL
URL=$(muapi image generate "logo" -m nano-banana-pro \\
  --output-json --jq '.outputs[0]')

# Account-saldo
CREDITS=$(muapi account balance \\
  --output-json --jq '.credits')`}
          />
        </div>
      </section>

      <section id="exit-codes" className="mt-16">
        <h2 className="text-2xl font-semibold tracking-tight">Exit codes</h2>
        <p className="mt-2 text-muted">
          Deterministisch en onafhankelijk van de HTTP-status. Zo schrijf je{" "}
          <code>case &quot;$?&quot;</code>-logica zonder string-parsing.
        </p>
        <div className="mt-4 overflow-hidden rounded-lg border border-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-card text-xs uppercase tracking-wider text-muted">
              <tr>
                <th className="px-4 py-3">Code</th>
                <th className="px-4 py-3">Naam</th>
                <th className="px-4 py-3">Betekenis</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border font-mono">
              {EXIT_CODES.map((e) => (
                <tr key={e.code}>
                  <td className="px-4 py-2 text-accent">{e.code}</td>
                  <td className="px-4 py-2 text-muted">{e.name}</td>
                  <td className="px-4 py-2 font-sans text-foreground">{e.meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6">
          <CodeBlock
            showPrompt={false}
            code={`#!/usr/bin/env bash
set -u
muapi image generate "x" --model flux-dev -d ./out
case "$?" in
  0)   echo "ok";;
  3)   echo "no key configured — run: muapi auth configure"; exit 2;;
  4)   echo "rate limited — sleep + retry"; sleep 30; exec "$0";;
  5)   echo "model not found"; exit 1;;
  6)   echo "out of credits — topup first"; exit 1;;
  7)   echo "timeout — try --no-wait + predict wait";;
  8)   echo "validation error — check your flags"; exit 1;;
  *)   echo "unknown error"; exit 1;;
esac`}
          />
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold tracking-tight">Submit → poll</h2>
        <p className="mt-2 text-muted">
          Video&apos;s duren 30 seconden tot 5 minuten. Gebruik <code>--no-wait</code> om direct
          een <code>request_id</code> terug te krijgen, en <code>muapi predict wait</code> om
          te pollen tot de job klaar is.
        </p>
        <div className="mt-4">
          <CodeBlock
            showPrompt={false}
            code={`# Submit, krijg direct id terug
REQUEST_ID=$(muapi video generate "drone shot over besneeuwde bergen" \\
  --model wan2.7 --no-wait \\
  --output-json --jq '.request_id' | tr -d '"')

# Polt tot klaar, downloadt automatisch
muapi predict wait "$REQUEST_ID" --download ./out

# Of check tussendoor
muapi predict result "$REQUEST_ID" --output-json --jq '.status'`}
          />
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold tracking-tight">Chain: upload → edit → download</h2>
        <div className="mt-4">
          <CodeBlock
            showPrompt={false}
            code={`URL=$(muapi upload file ./photo.jpg \\
  --output-json --jq '.url' | tr -d '"')

muapi image edit "make it look like a painting" \\
  --image "$URL" \\
  --model flux-kontext-pro \\
  --download ./outputs`}
          />
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold tracking-tight">API-keys roteren</h2>
        <div className="mt-4">
          <CodeBlock
            showPrompt={false}
            code={`NEW_KEY=$(muapi keys create --name "ci-$(date +%Y%m%d)" \\
  --output-json --jq '.api_key' | tr -d '"')
OLD_ID=$(muapi keys list --output-json --jq '.[0].id')
muapi keys delete "$OLD_ID" --yes

# Inject in CI
echo "::add-mask::$NEW_KEY"
echo "MUAPI_API_KEY=$NEW_KEY" >> "$GITHUB_ENV"`}
          />
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold tracking-tight">Endpoints ontdekken</h2>
        <p className="mt-2 text-muted">
          Voor dynamische discovery uit de live OpenAPI:
        </p>
        <div className="mt-4">
          <CodeBlock
            showPrompt={false}
            code={`muapi docs openapi --jq '.paths | keys[]'
muapi run <slug> -h    # schema-driven help per model
muapi models list --category video`}
          />
        </div>
      </section>
    </div>
  );
}
