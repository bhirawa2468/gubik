"use client";

import * as React from "react";
import { ArrowUpRight, Loader2, Check } from "lucide-react";
import { Section, SectionLabel } from "@/components/site/section";
import { Reveal } from "@/components/site/reveal";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const TYPES = ["SaaS / App", "Landing Page", "Interactive Story", "Design System", "Other"];

const SOCIALS = [
  { label: "Email", value: "hello@gubik.studio", href: "mailto:hello@gubik.studio" },
  { label: "Instagram", value: "@gubik.studio", href: "#" },
  { label: "Dribbble", value: "/gubik", href: "#" },
  { label: "Read.cv", value: "/gubik", href: "#" },
];

const NEXT_STEPS = [
  "We read it within 24h",
  "A 20-min intro call (no slides, just questions)",
  "Scoped proposal in 3 days",
];

export function ContactSection() {
  const { toast } = useToast();
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [type, setType] = React.useState(TYPES[0]);
  const [message, setMessage] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [done, setDone] = React.useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, type, message }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error ?? "Something went wrong");
      }
      setDone(true);
      toast({
        title: "Inquiry sent",
        description: data.message,
      });
      setName("");
      setEmail("");
      setType(TYPES[0]);
      setMessage("");
    } catch (err) {
      toast({
        title: "Couldn't send",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Section id="contact" className="border-t border-border">
      <SectionLabel index="07">Start a Project</SectionLabel>

      <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: pitch + meta */}
        <div className="lg:col-span-5">
          <Reveal as="div">
            <h2 className="font-display text-4xl font-semibold leading-[0.98] tracking-tight text-balance sm:text-5xl md:text-6xl">
              Let&apos;s build something{" "}
              <span className="font-serif-it font-normal text-brand">
                lightweight
              </span>
              .
            </h2>
          </Reveal>
          <Reveal delay={0.1} as="p" className="mt-6 max-w-md text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Cerita produk, constraint, timeline — kirim aja. Kita balas dengan
            jujur, bukan template.
          </Reveal>

          <Reveal delay={0.15} as="div" className="mt-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              what happens next
            </p>
            <ul className="mt-4 space-y-2.5">
              {NEXT_STEPS.map((s, i) => (
                <li key={s} className="flex items-center gap-3 text-sm">
                  <span className="font-mono text-xs text-brand">
                    0{i + 1}
                  </span>
                  <span className="text-foreground/80">{s}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2} as="div" className="mt-10 border-t border-border pt-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              or reach directly
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="group flex items-center justify-between rounded-lg border border-border px-3 py-2.5 transition-colors hover:border-brand/40 hover:bg-card"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                    {s.label}
                  </span>
                  <span className="flex items-center gap-1 text-xs font-medium">
                    {s.value}
                    <ArrowUpRight className="size-3 text-muted-foreground transition-colors group-hover:text-brand" />
                  </span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Right: form */}
        <Reveal delay={0.1} as="div" className="lg:col-span-7">
          <form
            onSubmit={onSubmit}
            className="rounded-xl border border-border bg-card/40 p-6 sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-border pb-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                project inquiry
              </span>
              <span className="font-mono text-[11px] text-brand">
                {done ? "[ sent ]" : "[ draft ]"}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label="Your name" htmlFor="name">
                <input
                  id="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rani Pratama"
                  className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-brand"
                />
              </Field>
              <Field label="Email" htmlFor="email">
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-brand"
                />
              </Field>
            </div>

            <div className="mt-5">
              <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                project type
              </p>
              <div className="flex flex-wrap gap-2">
                {TYPES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setType(t)}
                    className={cn(
                      "rounded-full border px-3.5 py-2 font-mono text-xs transition-colors",
                      type === t
                        ? "border-brand bg-brand text-brand-foreground"
                        : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground",
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <Field label="Tell us about it" htmlFor="message">
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Product, stage, what you're stuck on, timeline…"
                  className="w-full resize-none rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-brand"
                />
              </Field>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-colors hover:bg-brand hover:text-brand-foreground disabled:opacity-60 sm:w-auto"
            >
              {loading ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Sending…
                </>
              ) : done ? (
                <>
                  <Check className="size-4" />
                  Sent — send another?
                </>
              ) : (
                <>
                  Send inquiry
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </>
              )}
            </button>
            <p className="mt-3 font-mono text-[10px] text-muted-foreground">
              {"> "}no spam, no slides, no fluff. just a reply.
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground"
      >
        {label}
      </label>
      {children}
    </div>
  );
}
