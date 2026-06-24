import * as React from "react";
import { Section, SectionLabel } from "@/components/site/section";
import { Reveal } from "@/components/site/reveal";
import { ArrowUpRight } from "lucide-react";

const FORMATS = [
  {
    index: "01",
    name: "SaaS Dashboard",
    type: "Web App",
    scope: ["Product Design", "Front-end", "Design System"],
    brief: "Data dense, tapi calm. Hierarchy jelas, density tinggi tanpa noise.",
    preview: `┌──────────────────────┐
│ ▤ │ ▆ ▅ ▇ ▃ ▆  ●  │
│ ▤ │ ◯        ◑    │
│ ▤ │ ▆ ▃ ▇ ▅ ▆  ●  │
│ ▤ │ ════════════  │
└──────────────────────┘`,
  },
  {
    index: "02",
    name: "Mobile App UI",
    type: "iOS / Android",
    scope: ["UI", "Micro-interactions", "Prototype"],
    brief: "Thumb-first, character-led. Touch target pas, motion yang nempel.",
    preview: `   ┌─────────┐
   │ ◯ ● ◯   │
   │ ═══════ │
   │ ▦  ▦  ▦ │
   │ ▦  ▦  ▦ │
   │ [ ▶ ]   │
   └─────────┘`,
  },
  {
    index: "03",
    name: "Interactive Story",
    type: "Web",
    scope: ["Narrative", "Front-end", "Art Direction"],
    brief: "Scroll-driven narrative. World-building yang dibawa pelan, bukan dibanting.",
    preview: `┌──────────────────────┐
│  ~ once upon a ~     │
│      ▼               │
│  ~ a small spark ~   │
│      ▼               │
│  ~ and then: light ~ │
└──────────────────────┘`,
  },
  {
    index: "04",
    name: "Landing Page System",
    type: "Web",
    scope: ["Front-end", "Design System", "Landing"],
    brief: "Fast, modular, on-brand. Sekali build, pakai berkali-kali.",
    preview: `┌──────────────────────┐
│ ▬▬▬▬▬▬▬▬             │
│ ▬▬▬ ▬▬ ▬             │
│ [  start  →  ]       │
│ ▢   ▢   ▢            │
└──────────────────────┘`,
  },
];

export function WorkSection() {
  return (
    <Section id="work" className="border-t border-border">
      <SectionLabel index="05">Selected Work</SectionLabel>

      <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <Reveal as="div" className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-4xl md:text-5xl">
            Format-format yang biasa kita kerjakan.
          </h2>
        </Reveal>
        <Reveal delay={0.1} as="p" className="max-w-xs font-mono text-xs leading-relaxed text-muted-foreground">
          Sample scope per format — setiap project di-scope bareng, bukan
          paketan.
        </Reveal>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {FORMATS.map((f, i) => (
          <Reveal
            key={f.index}
            delay={i * 0.06}
            as="div"
            className="group relative overflow-hidden rounded-xl border border-border bg-card/40 transition-colors hover:border-brand/40"
          >
            {/* Preview */}
            <div className="relative border-b border-border bg-background/60 p-6">
              <div className="pointer-events-none absolute right-4 top-4 flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-border" />
                <span className="size-2 rounded-full bg-border" />
                <span className="size-2 rounded-full bg-brand/60" />
              </div>
              <pre
                aria-hidden
                className="m-0 overflow-x-auto font-mono text-[13px] leading-tight text-foreground/70 transition-colors group-hover:text-foreground"
              >
                {f.preview}
              </pre>
            </div>

            {/* Meta */}
            <div className="p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-brand">[{f.index}]</span>
                <span className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                  {f.type}
                </span>
              </div>
              <div className="mt-4 flex items-start justify-between gap-4">
                <h3 className="font-display text-2xl font-semibold tracking-tight">
                  {f.name}
                </h3>
                <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
              </div>
              <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                {f.brief}
              </p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {f.scope.map((s) => (
                  <span
                    key={s}
                    className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground"
                  >
                    {s}
                    <span className="ml-1.5 text-brand/50">·</span>
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
