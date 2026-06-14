import Link from "next/link";
import { COMMANDS, COMMAND_GROUPS } from "@/lib/source-data";
import { CodeBlock } from "@/components/code-block";

export const metadata = {
  title: "Commando's — muapi CLI",
  description: "Referentie van alle muapi commando's, vlaggen en voorbeelden.",
};

export default function CommandsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="text-xs font-mono text-muted">/commands</div>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">Commando-referentie</h1>
      <p className="mt-3 max-w-2xl text-muted">
        Alle subcommands van <code>muapi</code>. Klik door voor opties, voorbeelden en
        <code>--output-json</code>-varianten.
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        {COMMAND_GROUPS.map((g) => (
          <a
            key={g}
            href={`#${g}`}
            className="rounded-md border border-border bg-card px-3 py-1 font-mono text-xs hover:border-accent"
          >
            {g}
          </a>
        ))}
      </div>

      <section className="mt-12 rounded-lg border border-border bg-card p-6">
        <h2 className="font-semibold">Globale vlaggen</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-muted">
              <tr><th className="py-2 pr-6">Vlag</th><th className="py-2">Beschrijving</th></tr>
            </thead>
            <tbody className="font-mono text-xs">
              <tr className="border-t border-border"><td className="py-2 pr-6">--wait / --no-wait</td><td className="py-2 font-sans text-fg">Poll tot klaar (standaard: --wait)</td></tr>
              <tr className="border-t border-border"><td className="py-2 pr-6">--output-json / -j</td><td className="py-2 font-sans text-fg">Print raw JSON-responsie</td></tr>
              <tr className="border-t border-border"><td className="py-2 pr-6">--jq &lt;expr&gt;</td><td className="py-2 font-sans text-fg">Filter JSON-output (bijv. &apos;.outputs[0]&apos;)</td></tr>
              <tr className="border-t border-border"><td className="py-2 pr-6">--download &lt;dir&gt; / -d</td><td className="py-2 font-sans text-fg">Auto-download outputs naar directory</td></tr>
              <tr className="border-t border-border"><td className="py-2 pr-6">--no-color</td><td className="py-2 font-sans text-fg">Gekleurde output uitschakelen</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="mt-12 space-y-12">
        {COMMAND_GROUPS.map((group) => {
          const cmds = COMMANDS.filter((c) => c.group === group);
          return (
            <section key={group} id={group}>
              <h2 className="text-2xl font-semibold">
                <code className="text-accent">muapi {group}</code>
              </h2>
              <div className="mt-4 space-y-6">
                {cmds.map((cmd) => (
                  <article key={cmd.name} className="rounded-lg border border-border bg-card p-5">
                    <h3 className="font-mono text-sm text-accent">
                      <Link href={`/commands/${cmd.group}-${cmd.name}`} className="hover:underline">
                        muapi {cmd.group} {cmd.name}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm text-muted">{cmd.description}</p>
                    <p className="mt-2 text-xs text-muted">
                      <span className="text-foreground">Gebruik:</span> <code>{cmd.usage}</code>
                    </p>
                    {cmd.options.length > 0 && (
                      <div className="mt-3 overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead className="text-left text-muted">
                            <tr><th className="py-2 pr-6">Vlag</th><th className="py-2">Beschrijving</th></tr>
                          </thead>
                          <tbody>
                            {cmd.options.map((o) => (
                              <tr key={o.flag} className="border-t border-border">
                                <td className="py-2 pr-6 font-mono text-xs text-accent">{o.flag}</td>
                                <td className="py-2">{o.description}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                    <div className="mt-3">
                      <CodeBlock showPrompt code={cmd.example} />
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
