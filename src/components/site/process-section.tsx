import * as React from "react";
import { Section, SectionLabel } from "@/components/site/section";
import { Reveal } from "@/components/site/reveal";

const STEPS = [
  {
    n: "01",
    title: "Listen",
    body: "Dengerin narrative, goal, dan constraint teknis. Nggak mulai desain sebelum context jelas.",
  },
  {
    n: "02",
    title: "Frame",
    body: "User flow, structure, scope. Apa yang masuk, apa yang sengaja gak — diputuskan di sini.",
  },
  {
    n: "03",
    title: "Design",
    body: "Visual world, design system, assets, dan click prototype yang bisa dirasakan.",
  },
  {
    n: "04",
    title: "Build",
    body: "Front-end implementation: UI ringan, rapi, micro-interaction yang nempel.",
  },
  {
    n: "05",
    title: "Ship",
    body: "Handoff bersih + dokumentasi teknis. Tim lanjut tanpa kebingungan.",
  },
];

export function ProcessSection() {
  return (
    <Section id="process" className="border-t border-border">
      <SectionLabel index="06">Process</SectionLabel>

      <Reveal as="div" className="mt-8 max-w-3xl">
        <h2 className="font-display text-3xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-4xl md:text-5xl">
          Lima langkah, tiap layer earning tempatnya.
        </h2>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
        {STEPS.map((s, i) => (
          <Reveal
            key={s.n}
            delay={i * 0.06}
            as="div"
            className="group relative bg-background p-6 transition-colors hover:bg-card sm:p-7"
          >
            <div className="flex items-baseline justify-between">
              <span className="font-display text-4xl font-bold text-border transition-colors group-hover:text-brand/30">
                {s.n}
              </span>
              <span className="font-mono text-brand opacity-0 transition-opacity group-hover:opacity-100">
                ✳
              </span>
            </div>
            <h3 className="mt-5 font-display text-lg font-semibold tracking-tight sm:text-xl">
              {s.title}
            </h3>
            <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
              {s.body}
            </p>
          </Reveal>
        ))}
      </div>

      <Reveal as="p" delay={0.1} className="mt-8 flex items-center gap-3 font-mono text-xs text-muted-foreground">
        <span className="h-px w-8 bg-brand" />
        Rushed work compounds into regret. Kita jalan di pace yang diminta kerja.
      </Reveal>
    </Section>
  );
}
