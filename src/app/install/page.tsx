import { CodeBlock } from "@/components/code-block";
import { Tabs } from "@/components/ui/tabs";

export const metadata = {
  title: "Installeren — muapi CLI",
  description: "Installeer de muapi CLI via npm, pip, of draai zonder installatie via npx.",
};

export default function InstallPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <div className="text-xs font-mono text-muted">/install</div>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">Installeren</h1>
      <p className="mt-3 max-w-2xl text-muted">
        Drie paden, één binaire. Kies wat bij je stack past.
      </p>

      <div className="mt-10">
        <Tabs
          defaultValue="npm"
          tabs={[
            {
              value: "npm",
              label: "npm (aanbevolen)",
              content: (
                <>
                  <p className="mb-3 text-sm text-muted">
                    Geen Python nodig. Werkt op macOS, Linux, Windows. De npm-wrapper
                    installeert automatisch het Python-pakket.
                  </p>
                  <CodeBlock showPrompt code="npm install -g muapi-cli" />
                  <p className="mt-4 text-sm text-muted">Daarna direct bruikbaar:</p>
                  <CodeBlock showPrompt code="muapi --help" />
                </>
              ),
            },
            {
              value: "pipx",
              label: "pipx",
              content: (
                <>
                  <p className="mb-3 text-sm text-muted">
                    Voor Python-gebruikers. pipx isoleert het package en legt de
                    <code> muapi</code>-binary op PATH.
                  </p>
                  <CodeBlock showPrompt code="pipx install muapi-cli" />
                </>
              ),
            },
            {
              value: "pip",
              label: "pip",
              content: (
                <>
                  <p className="mb-3 text-sm text-muted">
                    Klassieke <code>pip install</code> als je geen pipx hebt.
                  </p>
                  <CodeBlock showPrompt code="pip install muapi-cli" />
                  <p className="mt-4 text-sm text-muted">
                    Of liever user-local om geen globale packages te wijzigen:
                  </p>
                  <CodeBlock showPrompt code="pip install --user muapi-cli" />
                </>
              ),
            },
            {
              value: "npx",
              label: "npx (zonder installatie)",
              content: (
                <>
                  <p className="mb-3 text-sm text-muted">
                    Eenmalig gebruik, vervuilt je globale environment niet.
                  </p>
                  <CodeBlock showPrompt code="npx muapi-cli --help" />
                </>
              ),
            },
          ]}
        />
      </div>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold">Verifiëren</h2>
        <p className="mt-2 text-muted">
          Na installatie, controleer de versie en of de binary gevonden wordt:
        </p>
        <div className="mt-4">
          <CodeBlock showPrompt code="muapi --version" />
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold">Shell-completion</h2>
        <p className="mt-2 text-muted">
          Bash, zsh en fish worden ondersteund:
        </p>
        <div className="mt-4">
          <CodeBlock showPrompt code={`muapi --install-completion bash
muapi --install-completion zsh
muapi --install-completion fish`} />
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold">Account aanmaken</h2>
        <p className="mt-2 text-muted">
          Of plak een bestaande API-sleutel:
        </p>
        <div className="mt-4">
          <CodeBlock showPrompt code={`# Nieuwe gebruiker
muapi auth register --email jij@voorbeeld.nl --password "..."
muapi auth verify --email jij@voorbeeld.nl --otp 123456
muapi auth login --email jij@voorbeeld.nl --password "..."

# Of bestaande key
muapi auth configure --api-key "JOUW_SLEUTEL"`} />
        </div>
      </section>
    </div>
  );
}
