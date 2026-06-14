import Link from "next/link";
import { notFound } from "next/navigation";
import { COMMANDS } from "@/lib/source-data";
import { CodeBlock } from "@/components/code-block";

export function generateStaticParams() {
  return COMMANDS.map((c) => ({ name: `${c.group}-${c.name}` }));
}

export default async function CommandDetail({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;
  const cmd = COMMANDS.find((c) => `${c.group}-${c.name}` === name);
  if (!cmd) notFound();

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <Link href="/commands" className="text-sm text-muted hover:text-foreground">
        ← Terug naar commando-referentie
      </Link>
      <h1 className="mt-4 text-4xl font-bold">
        <code className="text-accent">muapi {cmd.group} {cmd.name}</code>
      </h1>
      <p className="mt-3 text-muted">{cmd.description}</p>

      <section className="mt-10">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">Gebruik</h2>
        <div className="mt-2">
          <CodeBlock showPrompt code={cmd.usage} />
        </div>
      </section>

      {cmd.options.length > 0 && (
        <section className="mt-10">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">Vlaggen</h2>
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
        </section>
      )}

      <section className="mt-10">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">Voorbeeld</h2>
        <div className="mt-2">
          <CodeBlock showPrompt code={cmd.example} />
        </div>
      </section>
    </div>
  );
}
