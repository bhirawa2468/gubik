import * as React from "react";
import { Section, SectionLabel } from "@/components/site/section";
import { Reveal } from "@/components/site/reveal";
import { Check, X } from "lucide-react";

const NOT_US = [
  "UI artist yang cuma bikin shot Behance",
  "Agency besar yang lambat dan mahal",
  'Developer yang desainnya "cukup"',
];

export function AnswerSection() {
  return (
    <Section className="border-t border-border">
      <SectionLabel index="02">Our Answer</SectionLabel>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
        {/* Not us */}
        <Reveal as="div" className="rounded-xl border border-border bg-card/40 p-6 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            kita bukan
          </p>
          <ul className="mt-6 space-y-4">
            {NOT_US.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-border text-muted-foreground">
                  <X className="size-3" />
                </span>
                <span className="text-pretty text-base text-muted-foreground line-through decoration-muted-foreground/40 sm:text-lg">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Are us */}
        <Reveal
          as="div"
          delay={0.1}
          className="relative flex flex-col justify-between overflow-hidden rounded-xl border border-brand/30 bg-brand/5 p-6 sm:p-8"
        >
          <div className="pointer-events-none absolute -right-6 -top-6 select-none font-display text-[10rem] font-bold leading-none text-brand/10">
            ®
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand">
            kita adalah
          </p>
          <div className="mt-6 flex items-start gap-3">
            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand text-brand-foreground">
              <Check className="size-3" />
            </span>
            <p className="text-pretty text-base font-medium sm:text-lg">
              Desainer yang ngerti product narrative{" "}
              <span className="text-muted-foreground">dan</span> technical
              feasibility.
            </p>
          </div>
        </Reveal>
      </div>

      {/* Positioning statement */}
      <Reveal as="div" delay={0.15} className="mt-10">
        <div className="rounded-xl border border-border bg-foreground p-8 text-background sm:p-12">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-background/50">
            positioning
          </p>
          <p className="mt-5 font-display text-2xl font-semibold leading-[1.1] tracking-tight text-balance sm:text-3xl md:text-4xl">
            Product &amp; UI Designer for{" "}
            <span className="text-brand">lightweight</span>,{" "}
            <span className="font-serif-it font-normal">character-driven</span>{" "}
            digital products.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
