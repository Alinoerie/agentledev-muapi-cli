import { CodeBlock } from "@/components/code-block";
import { MODELS } from "@/lib/source-data";
import { Pill } from "@/components/ui/tabs";

const categoryLabels: Record<string, { label: string; variant: "image" | "video" | "audio" }> = {
  image: { label: "Afbeelding", variant: "image" },
  video: { label: "Video", variant: "video" },
  audio: { label: "Audio", variant: "audio" },
};

const typeLabels: Record<string, string> = {
  t2i: "text → image",
  i2i: "image → image",
  t2v: "text → video",
  i2v: "image → video",
  music: "music (Suno)",
  audio: "audio (MMAudio)",
};

export default function ModelsPage() {
  const grouped = MODELS.reduce<Record<string, typeof MODELS>>((acc, m) => {
    (acc[m.category] ??= []).push(m);
    return acc;
  }, {});

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="text-xs font-mono text-muted">/models</div>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">Model-catalogus</h1>
      <p className="mt-3 max-w-2xl text-muted">
        De aliassen die de CLI herkent, en de upstream muapi.ai-endpoints die ze aanroepen.
        Korte alias voor dagelijks gebruik, volledige slug voor de <code>run</code>-command.
      </p>

      <div className="mt-4 rounded-md border border-border bg-card p-4 text-sm text-muted">
        Bron: gespiegeld van{" "}
        <a
          href="https://github.com/SamurAIGPT/muapi-cli/blob/main/muapi/commands/image.py"
          className="text-foreground underline"
          target="_blank"
          rel="noreferrer"
        >
          muapi/commands/image.py
        </a>{" "}
        en{" "}
        <a
          href="https://github.com/SamurAIGPT/muapi-cli/blob/main/muapi/commands/video.py"
          className="text-foreground underline"
          target="_blank"
          rel="noreferrer"
        >
          muapi/commands/video.py
        </a>
        . Voor de live catalogus: <code>muapi models list</code> of{" "}
        <code>muapi docs openapi</code>.
      </div>

      {Object.entries(grouped).map(([cat, models]) => {
        const meta = categoryLabels[cat] ?? { label: cat, variant: "image" as const };
        return (
          <section key={cat} className="mt-12">
            <div className="flex items-baseline gap-3">
              <h2 className="text-2xl font-semibold tracking-tight">{meta.label}</h2>
              <Pill variant={meta.variant}>{models.length} aliassen</Pill>
            </div>
            <div className="mt-5 overflow-hidden rounded-lg border border-border">
              <table className="w-full text-left text-sm">
                <thead className="bg-card text-xs uppercase tracking-wider text-muted">
                  <tr>
                    <th className="px-4 py-3">Alias</th>
                    <th className="px-4 py-3">Type</th>
                    <th className="px-4 py-3">Endpoint-slug</th>
                    <th className="px-4 py-3">Probeer</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {models.map((m) => (
                    <tr key={`${m.alias}-${m.endpoint}`} className="hover:bg-card/50">
                      <td className="px-4 py-2 font-mono text-foreground">{m.alias}</td>
                      <td className="px-4 py-2 text-xs text-muted">{typeLabels[m.type] ?? m.type}</td>
                      <td className="px-4 py-2 font-mono text-xs text-muted">{m.endpoint}</td>
                      <td className="px-4 py-2">
                        <code className="text-xs text-accent">
                          muapi run {m.endpoint} -p &quot;…&quot;
                        </code>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        );
      })}

      <section className="mt-16">
        <h2 className="text-2xl font-semibold tracking-tight">Nieuw model? Schema-driven `run`.</h2>
        <p className="mt-2 text-muted">
          Voor modellen die nog niet in de curated commando&apos;s zitten, gebruik je{" "}
          <code>muapi run</code> met de endpoint-slug. <code>-h</code> haalt de inputs uit de
          live OpenAPI-specificatie.
        </p>
        <div className="mt-4">
          <CodeBlock
            showPrompt={false}
            code={`# Ontdek de inputs van een willekeurig model
muapi run nano-banana-2 -h

# Run het
muapi run nano-banana-2 -p "een logo voor een koffiezaak" \\
  -i num_images=2 --download ./out

# Pipe-safe JSON
muapi run flux-dev-image -p "..." --output-json --jq '.outputs[0]'`}
          />
        </div>
      </section>
    </div>
  );
}
