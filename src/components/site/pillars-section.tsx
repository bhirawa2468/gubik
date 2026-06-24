import * as React from "react";
import { Section, SectionLabel } from "@/components/site/section";
import { Reveal } from "@/components/site/reveal";

const PILLARS = [
  {
    index: "01",
    title: "Mood & Narrative",
    body: "World-building visual yang kuat. Setiap produk punya dunia, tone, dan karakternya sendiri — bukan template generik.",
    tags: ["concept", "narrative", "art direction"],
    art: `   \\ | /
   ─ ✳ ─
   / | \\
    ✳`,
  },
  {
    index: "02",
    title: "Lightweight Tech",
    body: "ASCII, vector, animasi kecil, load cepat. Ekspresif tanpa membawa berat. Performant by default, bukan bonus.",
    tags: ["vector", "ascii", "micro-motion"],
    art: ` ┌──────┐
 │ ▸ _   │
 └──────┘
 <code/>`,
  },
  {
    index: "03",
    title: "Clear Flow",
    body: "User journey dari lihat → paham → coba → beli. Setiap layer punya tujuan; tiap klik ngerasa jelas.",
    tags: ["user flow", "wireframe", "prototype"],
    art: `● → ◑ → ◉
lihat → beli
   flow`,
  },
];

export function PillarsSection() {
  return (
    <Section className="border-t border-border">
      <SectionLabel index="03">How We Work</SectionLabel>

      <Reveal as="div" className="mt-8 max-w-3xl">
        <h2 className="font-display text-3xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-4xl md:text-5xl">
          Tiga pilar yang kita pegang tiap projek.
        </h2>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {PILLARS.map((p, i) => (
          <Reveal
            key={p.index}
            delay={i * 0.08}
            as="div"
            className="group relative flex flex-col rounded-xl border border-border bg-card/40 p-6 transition-colors hover:border-brand/40 hover:bg-card sm:p-7"
          >
            <div className="flex items-center justify-between">
              <pre
                aria-hidden
                className="m-0 font-mono text-[13px] leading-tight text-brand"
              >
                {p.art}
              </pre>
              <span className="font-mono text-xs text-muted-foreground">
                [{p.index}]
              </span>
            </div>

            <h3 className="mt-8 font-display text-xl font-semibold tracking-tight sm:text-2xl">
              {p.title}
            </h3>
            <p className="mt-3 flex-1 text-pretty text-sm leading-relaxed text-muted-foreground">
              {p.body}
            </p>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground transition-colors group-hover:border-brand/40 group-hover:text-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
