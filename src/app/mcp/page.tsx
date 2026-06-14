import { CodeBlock } from "@/components/code-block";
import { MCP_TOOLS } from "@/lib/source-data";
import { Tabs } from "@/components/ui/tabs";

const toolsByCategory = MCP_TOOLS.reduce<Record<string, typeof MCP_TOOLS>>((acc, t) => {
  (acc[t.category] ??= []).push(t);
  return acc;
}, {});

export default function McpPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <div className="text-xs font-mono text-muted">/mcp</div>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">MCP-integratie</h1>
      <p className="mt-3 max-w-2xl text-muted">
        Twee transporten, dezelfde <strong>19 tools</strong>. Kies hosted (geen install) of
        stdio (lokaal, via de CLI).
      </p>

      <div className="mt-10">
        <Tabs
          defaultValue="claude-code"
          tabs={[
            {
              value: "claude-code",
              label: "Claude Code",
              content: (
                <>
                  <p className="mb-3 text-sm text-muted">Eén commando, klaar.</p>
                  <CodeBlock
                    showPrompt
                    code={`claude mcp add --transport http muapi \\
  https://api.muapi.ai/mcp \\
  --header "Authorization: Bearer YOUR_MUAPI_KEY"`}
                  />
                </>
              ),
            },
            {
              value: "cursor",
              label: "Cursor",
              content: (
                <>
                  <p className="mb-3 text-sm text-muted">Voeg toe aan <code>mcp.json</code> (Cmd+Shift+P → Open MCP settings).</p>
                  <CodeBlock
                    showPrompt={false}
                    language="json"
                    code={`{
  "mServers": {
    "muapi": {
      "url": "https://api.muapi.ai/mcp",
      "headers": { "Authorization": "Bearer YOUR_MUAPI_KEY" }
    }
  }
}`}
                  />
                </>
              ),
            },
            {
              value: "windsurf",
              label: "Windsurf",
              content: (
                <>
                  <p className="mb-3 text-sm text-muted">Settings → MCP.</p>
                  <CodeBlock
                    showPrompt={false}
                    language="json"
                    code={`{
  "mcpServers": {
    "muapi": {
      "serverUrl": "https://api.muapi.ai/mcp",
      "headers": { "Authorization": "Bearer YOUR_MUAPI_KEY" }
    }
  }
}`}
                  />
                </>
              ),
            },
            {
              value: "desktop",
              label: "Claude Desktop (stdio)",
              content: (
                <>
                  <p className="mb-3 text-sm text-muted">
                    Start de CLI als lokale stdio-server. Vereist <code>npm install -g muapi-cli</code>.
                  </p>
                  <CodeBlock
                    showPrompt={false}
                    code={`muapi mcp serve`}
                  />
                  <p className="mt-4 text-sm text-muted">
                    In <code>~/Library/Application Support/Claude/claude_desktop_config.json</code> (macOS) of
                    equivalent op je platform:
                  </p>
                  <CodeBlock
                    showPrompt={false}
                    language="json"
                    code={`{
  "mcpServers": {
    "muapi": {
      "command": "muapi",
      "args": ["mcp", "serve"],
      "env": { "MUAPI_API_KEY": "your-key-here" }
    }
  }
}`}
                  />
                </>
              ),
            },
          ]}
        />
      </div>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold tracking-tight">De 19 tools</h2>
        <p className="mt-2 text-muted">
          Identieke toolset in beide transporten. Elke tool heeft een JSON-Schema input en
          <code> outputSchema</code>, plus <code>annotations</code> (readOnlyHint /
          idempotentHint) zodat agents veilig kunnen auto-routen.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {Object.entries(toolsByCategory).map(([cat, tools]) => (
            <div key={cat} className="rounded-lg border border-border bg-card p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted">
                {cat}
              </div>
              <ul className="mt-3 space-y-1.5">
                {tools.map((t) => (
                  <li key={t.name} className="font-mono text-xs text-foreground">
                    {t.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold tracking-tight">Voorbeeld: agent-loop</h2>
        <p className="mt-2 text-muted">
          Zodra je MCP geconfigureerd is, kan je agent direct de tools aanroepen:
        </p>
        <div className="mt-4">
          <CodeBlock
            showPrompt={false}
            language="text"
            code={`> gebruik muapi_image_generate om een logo te maken voor mijn koffiezaak
> sla het op en laat me de URL zien

[agent calls muapi_image_generate(prompt="minimal logo for a coffee shop", model="nano-banana-pro")]
[agent receives { request_id, status: "processing" }]
[agent calls muapi_predict_result(request_id) until status=completed]
[agent returns .outputs[0] to user]`}
          />
        </div>
      </section>
    </div>
  );
}
