import * as React from "react";
import { Section, SectionLabel } from "@/components/site/section";
import { Reveal } from "@/components/site/reveal";

const SERVICES = [
  {
    index: "01",
    role: "Lead",
    title: "CD / Product Design",
    desc: "Leading the product narrative — dari ide mentah sampai spec yang siap di-build.",
    items: [
      "concept",
      "structure",
      "user flow",
      "design system",
      "assets",
      "prototype",
      "narrative",
    ],
  },
  {
    index: "02",
    role: "Build",
    title: "Front-end",
    desc: "Implementasi UI yang ringan dan rapi. Landing page, webapp sederhana, micro-interaction yang nempel.",
    items: [
      "UI implementation",
      "landing pages",
      "simple webapp",
      "micro-interactions",
    ],
  },
  {
    index: "03",
    role: "Collab",
    title: "Backend partner",
    desc: "Bekerja sama dengan partner backend untuk database, API, auth, dan logika MVP dasar.",
    items: ["database", "API", "auth", "basic MVP logic"],
  },
  {
    index: "04",
    role: "Always-on",
    title: "Mastery",
    desc: "Fundamen yang selalu diasah: wireframe, user flow, click prototype, dan komunikasi teknis.",
    items: [
      "wireframe",
      "user flow",
      "click prototype",
      "technical communication",
    ],
  },
];

export function ServicesSection() {
  return (
    <Section id="services" className="border-t border-border">
      <SectionLabel index="04">What We Ship</SectionLabel>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <Reveal as="div" className="lg:col-span-7">
          <h2 className="font-display text-3xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-4xl md:text-5xl">
            Empat lapisan kerja, satu kepala designer.
          </h2>
        </Reveal>
        <Reveal delay={0.1} as="p" className="text-pretty text-base leading-relaxed text-muted-foreground lg:col-span-5 lg:pt-2 sm:text-lg">
          Dari concept sampai ship — kita pegang full spectrum, dan jujur soal
          bagian mana yang di-run sendiri vs. bareng partner.
        </Reveal>
      </div>

      <div className="mt-12 overflow-hidden rounded-xl border border-border">
        {SERVICES.map((s, i) => (
          <Reveal
            key={s.index}
            as="div"
            delay={i * 0.05}
            className="group relative border-t border-border first:border-t-0"
          >
            <div className="grid grid-cols-1 gap-5 p-6 transition-colors hover:bg-card/50 sm:grid-cols-12 sm:items-start sm:gap-6 sm:p-8">
              <div className="sm:col-span-1">
                <span className="font-mono text-xs text-brand">[{s.index}]</span>
              </div>
              <div className="sm:col-span-5">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                    {s.title}
                  </h3>
                  <span className="rounded-full border border-border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                    {s.role}
                  </span>
                </div>
                <p className="mt-3 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {s.desc}
                </p>
              </div>
              <div className="sm:col-span-6">
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  deliverables
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {s.items.map((it) => (
                    <span
                      key={it}
                      className="rounded-full border border-border bg-background px-3 py-1.5 font-mono text-xs text-foreground/80 transition-colors group-hover:border-brand/40"
                    >
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            {/* amber hover bar */}
            <span className="absolute inset-y-0 left-0 w-0.5 bg-brand opacity-0 transition-opacity group-hover:opacity-100" />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
