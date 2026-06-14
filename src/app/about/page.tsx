import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <div className="text-xs font-mono text-muted">/about</div>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">Over muapi-cli</h1>

      <section className="mt-8 space-y-4 text-muted">
        <p>
          <strong className="text-foreground">muapi-cli</strong> is de officiële command-line
          interface voor{" "}
          <a className="text-foreground underline" href="https://muapi.ai" target="_blank" rel="noreferrer">
            muapi.ai
          </a>{" "}
          — één binary die de hele generatieve-media-catalogus aanspreekt: 40+ modellen voor
          afbeelding, video en audio, plus MCP-ondersteuning zodat AI-agents elke model als
          tool-call kunnen aanroepen.
        </p>
        <p>
          De bron staat op{" "}
          <a
            className="text-foreground underline"
            href="https://github.com/SamurAIGPT/muapi-cli"
            target="_blank"
            rel="noreferrer"
          >
            github.com/SamurAIGPT/muapi-cli
          </a>{" "}
          en is uitgegeven onder de MIT-licentie.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight">Licentie</h2>
        <div className="mt-3 rounded-lg border border-border bg-card p-5 text-sm text-muted">
          <p>
            MIT License — Copyright (c) 2024 SamurAIGPT / Anil Matcha.
          </p>
          <p className="mt-3">
            NL-port en site-implementatie: Copyright (c) Alisionary.
          </p>
          <p className="mt-3">
            Toestemming wordt hierbij verleend, gratis, aan eenieder die een kopie van deze
            software en bijbehorende documentatiebestanden (de &quot;Software&quot;) verkrijgt,
            om zonder beperking de Software te gebruiken, inclusief maar niet beperkt tot de
            rechten om kopieën te maken, de Software te wijzigen, samen te voegen, te
            publiceren, te distribueren, in sublicentie te geven en/of kopieën van de
            Software te verkopen, en om personen aan wie de Software wordt geleverd dit toe
            te staan, onder de volgende voorwaarden: het bovenstaande copyright-bericht en
            deze toestemming moeten worden opgenomen in alle kopieën of substantiële delen
            van de Software.
          </p>
          <p className="mt-3">
            DE SOFTWARE WORDT GELEVERD &quot;AS IS&quot;, ZONDER ENIGE GARANTIE.
          </p>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight">Credits</h2>
        <ul className="mt-3 space-y-2 text-sm text-muted">
          <li>
            <strong className="text-foreground">Bron & CLI:</strong>{" "}
            <a className="underline" href="https://github.com/SamurAIGPT/muapi-cli" target="_blank" rel="noreferrer">
              SamurAIGPT / Anil Matcha
            </a>
          </li>
          <li>
            <strong className="text-foreground">Upstream API:</strong>{" "}
            <a className="underline" href="https://muapi.ai" target="_blank" rel="noreferrer">
              muapi.ai
            </a>
          </li>
          <li>
            <strong className="text-foreground">NL site & branding:</strong>{" "}
            Alisionary&apos;s AI-studio
          </li>
        </ul>
      </section>

      <div className="mt-12 flex gap-3">
        <Link
          href="/install"
          className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-fg hover:opacity-90"
        >
          Aan de slag →
        </Link>
        <Link
          href="/commands"
          className="rounded-md border border-border bg-card px-4 py-2 text-sm font-medium hover:border-foreground/40"
        >
          Commando-referentie
        </Link>
      </div>
    </div>
  );
}
