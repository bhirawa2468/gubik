"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { Marquee } from "@/components/site/marquee";
import { Ascii } from "@/components/site/ascii";

const STATUS_ITEMS = [
  "GUBIK®",
  "EST. 2025",
  "PRODUCT & UI DESIGN STUDIO",
  "JAKARTA · ID",
  "STATUS: OPEN FOR Q1",
];

const TICKER = [
  "Product Design",
  "UI Design",
  "Front-end",
  "Micro-interactions",
  "Design Systems",
  "Click Prototypes",
  "Landing Pages",
  "Interactive Stories",
  "User Flow",
  "Narrative",
];

const ease = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden pt-16">
      {/* Faded blueprint grid backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid bg-grid-fade opacity-60" />
      {/* Paper grain */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grain opacity-[0.04]" />

      {/* Status bar */}
      <div className="border-b border-border">
        <div className="mx-auto flex max-w-7xl items-center gap-4 overflow-x-auto px-5 py-2.5 sm:px-8">
          <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-75" />
              <span className="relative inline-flex size-1.5 rounded-full bg-brand" />
            </span>
            live
          </span>
          <span className="hidden h-3 w-px bg-border sm:block" />
          {STATUS_ITEMS.map((s, i) => (
            <React.Fragment key={s}>
              <span className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                {s}
              </span>
              {i < STATUS_ITEMS.length - 1 && (
                <span className="hidden text-brand/60 sm:inline">/</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-10 pt-28 sm:px-8 sm:pt-36 lg:pb-16 lg:pt-44">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground"
        >
          <span className="text-brand">[00]</span>
          <span className="h-px w-8 bg-border" />
          <span>Introducing</span>
        </motion.div>

        {/* Headline */}
        <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-6">
          <h1 className="col-span-1 lg:col-span-8">
            <span className="block overflow-hidden">
              <motion.span
                className="block font-display text-[clamp(2.5rem,11vw,4.5rem)] font-bold leading-[0.92] tracking-[-0.03em] sm:text-7xl md:text-8xl lg:text-[7.5rem]"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, ease, delay: 0.05 }}
              >
                Lightweight
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block font-display text-[clamp(2.5rem,11vw,4.5rem)] font-bold leading-[0.92] tracking-[-0.03em] sm:text-7xl md:text-8xl lg:text-[7.5rem]"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, ease, delay: 0.13 }}
              >
                Product
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block font-display text-[clamp(2.5rem,11vw,4.5rem)] font-bold leading-[0.92] tracking-[-0.03em] sm:text-7xl md:text-8xl lg:text-[7.5rem]"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, ease, delay: 0.21 }}
              >
                <span className="font-serif-it font-normal text-brand">
                  Interfaces
                </span>
                <span className="text-brand">.</span>
              </motion.span>
            </span>
          </h1>

          {/* ASCII spec card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.32 }}
            className="col-span-1 flex items-start lg:col-span-4 lg:justify-end"
          >
            <div className="w-full max-w-sm rounded-xl border border-border bg-card/60 p-5 backdrop-blur-sm">
              <Ascii label="studio.spec" className="text-[11px]">
{`┌─ gubik ─────────────────┐
│  product + ui design    │
│  lightweight tech       │
│  clear flow             │
│                         │
│  est. 2025   [ID]       │
│  status    : open       │
│  stack     : vector+    │
│              ascii+code │
└─────────────────────────┘`}
              </Ascii>
              <p className="mt-4 font-mono text-[11px] leading-relaxed text-muted-foreground">
                {"> "}a studio for founders who want interface that&apos;s
                expressive <span className="text-foreground">and</span> shippable.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Sub + tagline */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-border pt-8 lg:grid-cols-12">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.4 }}
            className="col-span-1 max-w-xl text-pretty text-lg leading-snug text-foreground sm:text-xl lg:col-span-7"
          >
            Product &amp; UI Design Studio for{" "}
            <span className="text-brand">SaaS</span>,{" "}
            <span className="text-brand">Apps</span>, and{" "}
            <span className="text-brand">Interactive Stories</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.48 }}
            className="col-span-1 lg:col-span-5"
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              tagline
            </p>
            <p className="mt-2 font-display text-xl font-medium leading-snug sm:text-2xl">
              Visual yang <span className="text-brand">kuat</span>. Kode yang{" "}
              <span className="text-brand">ringan</span>. Flow yang{" "}
              <span className="text-brand">jelas</span>.
            </p>
          </motion.div>
        </div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease, delay: 0.56 }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <Link
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-colors hover:bg-brand hover:text-brand-foreground"
          >
            Start a project
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <Link
            href="#approach"
            className="group inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-brand hover:text-brand"
          >
            See our approach
            <span className="font-mono text-xs text-muted-foreground transition-colors group-hover:text-brand">
              ↓
            </span>
          </Link>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-14 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground"
        >
          <ArrowDown className="size-3.5 animate-bounce text-brand" />
          scroll to explore
        </motion.div>
      </div>

      {/* Ticker marquee */}
      <div className="border-y border-border bg-foreground py-3.5 text-background">
        <Marquee duration={28}>
          {TICKER.map((t, i) => (
            <div key={t} className="flex items-center">
              <span className="px-6 font-mono text-xs uppercase tracking-[0.2em]">
                {t}
              </span>
              <span className="text-brand">{i % 2 === 0 ? "✳" : "→"}</span>
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
