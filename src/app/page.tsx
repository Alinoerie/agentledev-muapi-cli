import Link from "next/link";

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <section className="py-20 sm:py-28">
        <p className="mb-4 font-mono text-sm text-accent">$ muapi — agent-first CLI</p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          Genereer afbeeldingen, video en audio
          <br />
          vanuit je terminal.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted">
          Eén CLI voor 40+ generatieve modellen. Agent-first: JSON-output,
          jq-filters, semantische exit-codes, MCP-server. Werkt met Claude
          Code, Cursor, Windsurf en Claude Desktop.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="https://github.com/SamurAIGPT/muapi-cli"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-medium text-accent-fg hover:opacity-90"
          >
            Installeer via npm →
          </a>
          <Link
            href="/for-agents"
            className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-medium hover:border-accent"
          >
            Voor agenten
          </Link>
        </div>
      </section>

      <section className="border-t border-border py-16">
        <h2 className="text-2xl font-semibold">Installeren</h2>
        <p className="mt-2 text-muted">Drie paden, één binaire. Kies wat bij je past.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-border bg-card p-5">
            <p className="font-mono text-xs uppercase tracking-wide text-accent">npm (aanbevolen)</p>
            <p className="mt-1 text-sm text-muted">Geen Python nodig. Werkt op macOS, Linux, Windows.</p>
            <pre className="mt-3"><code>npm install -g muapi-cli</code></pre>
          </div>
          <div className="rounded-lg border border-border bg-card p-5">
            <p className="font-mono text-xs uppercase tracking-wide text-accent">pip / pipx</p>
            <p className="mt-1 text-sm text-muted">Voor Python-gebruikers. pipx isoleert het package.</p>
            <pre className="mt-3"><code>pipx install muapi-cli</code></pre>
          </div>
          <div className="rounded-lg border border-border bg-card p-5">
            <p className="font-mono text-xs uppercase tracking-wide text-accent">npx (zonder installatie)</p>
            <p className="mt-1 text-sm text-muted">Eenmalig gebruik, vervuilt je globale environment niet.</p>
            <pre className="mt-3"><code>npx muapi-cli --help</code></pre>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-16">
        <h2 className="text-2xl font-semibold">Snel starten</h2>
        <p className="mt-2 text-muted">Account, inloggen, eerste generatie.</p>
        <pre className="mt-4">
          <code>{`# Nieuwe gebruiker? Maak een account aan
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
muapi predict wait <request_id>`}</code>
        </pre>
      </section>

      <section className="border-t border-border py-16">
        <h2 className="text-2xl font-semibold">Categorieën</h2>
        <p className="mt-2 text-muted">Eén CLI, alle modaliteiten.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { name: "Afbeelding", desc: "Text-to-image en image-to-image via flux, gpt4o, midjourney, seedream en meer.", cmd: "muapi image generate" },
            { name: "Video", desc: "Text-to-video en image-to-video via veo3, kling, seedance, runway, pixverse.", cmd: "muapi video generate" },
            { name: "Audio", desc: "Muziek met Suno, MMAudio voor video, remix en extend.", cmd: "muapi audio create" },
            { name: "Verbetering", desc: "Upscale, background removal, face-swap, ghibli-stijl, outpaint.", cmd: "muapi enhance upscale" },
            { name: "Bewerking", desc: "Lip-sync, dans, kleding wisselen, highlight-extractie.", cmd: "muapi edit lipsync" },
            { name: "Schema-driven runner", desc: "Draai elk model via endpoint-naam. -h haalt de live OpenAPI op.", cmd: "muapi run <model> -h" },
          ].map((c) => (
            <div key={c.name} className="rounded-lg border border-border bg-card p-5">
              <p className="font-medium">{c.name}</p>
              <p className="mt-1 text-sm text-muted">{c.desc}</p>
              <p className="mt-3 font-mono text-xs text-accent">{c.cmd}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-border py-16">
        <h2 className="text-2xl font-semibold">Voor agenten</h2>
        <p className="mt-2 max-w-2xl text-muted">
          Alle commando&apos;s ondersteunen <code>--output-json</code> en <code>--jq</code> voor
          pipe-veilige JSON. Asynchrone jobs geven een <code>request_id</code> terug
          die je met <code>muapi predict wait</code> kunt pollen. Semantische exit-codes
          (0, 1, 3, 4, 5, 6, 7, 8) zodat agents kunnen branchen zonder stderr te parsen.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/for-agents"
            className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium hover:border-accent"
          >
            Exit codes + MCP →
          </Link>
          <Link
            href="/commands"
            className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium hover:border-accent"
          >
            Commando-referentie →
          </Link>
        </div>
      </section>
    </div>
  );
}
