import * as React from "react";
import { Section, SectionLabel } from "@/components/site/section";
import { Reveal } from "@/components/site/reveal";
import { Spark } from "@/components/site/ascii";

const GAPS = [
  {
    tag: "A",
    title: "Berat & lambat",
    body: "UI trend sekarang over-decorated, layering berlebih, animasi yang menahan load. Hierarchy pesan tenggelam di bawah hiasan.",
  },
  {
    tag: "B",
    title: "Ekspresif tapi implementable",
    body: "Founder & studio butuh interface yang punya karakter — tapi tetap bisa di-build realistis, on-budget, dan on-time.",
  },
  {
    tag: "C",
    title: "Visual tanpa flow",
    body: "Banyak desainer jago visual tapi tidak paham flow produk. Hasilnya cantik di shot, pusing dipakai.",
  },
  {
    tag: "D",
    title: "Flow tanpa visual",
    body: "Banyak UX-er paham flow tapi flat secara visual. Fungsional, ya — tapi lupa dikit, gak meninggalkan jejak.",
  },
];

export function GapSection() {
  return (
    <Section id="approach" className="border-t border-border">
      <SectionLabel index="01">The Gap</SectionLabel>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-7" as="div">
          <h2 className="font-display text-3xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-4xl md:text-5xl">
            Yang kita lihat sekarang:{" "}
            <span className="text-muted-foreground">UI itu</span>{" "}
            <span className="text-brand">berat</span>,{" "}
            <span className="text-brand">over-decorated</span>, dan{" "}
            <span className="text-brand">lambat load</span>.
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-5 lg:pt-2" as="div">
          <p className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Ada gap yang jelas di industri: visual dan flow jarang ketemu di
            orang yang sama. Padahal produk yang menang punya{" "}
            <span className="text-foreground">keduanya</span> — dan tahu kapan
            harus memilih ringan daripada ribet.
          </p>
        </Reveal>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
        {GAPS.map((g, i) => (
          <Reveal
            key={g.tag}
            delay={i * 0.06}
            as="div"
            className="group relative bg-background p-6 transition-colors hover:bg-card sm:p-8"
          >
            <div className="flex items-start justify-between">
              <span className="font-mono text-xs text-brand">
                [{g.tag}]
              </span>
              <Spark className="text-base opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
            <h3 className="mt-6 font-display text-xl font-semibold tracking-tight sm:text-2xl">
              {g.title}
            </h3>
            <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
              {g.body}
            </p>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1} as="div">
        <p className="mt-10 flex items-start gap-3 border-l-2 border-brand pl-5 font-display text-lg font-medium leading-snug sm:text-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-brand">
            gap
          </span>
          <span>
            Butuh desainer yang ngerti{" "}
            <span className="text-brand">product narrative</span> +{" "}
            <span className="text-brand">technical feasibility</span>.
          </span>
        </p>
      </Reveal>
    </Section>
  );
}
