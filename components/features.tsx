"use client";

import Image from "next/image";
import { CheckIcon } from "lucide-react";

const sections = [
  {
    eyebrow: "Portfolio Intelligence",
    headline: "See every project.\nCatch every risk.",
    body: "One view across your entire portfolio — health scores, budget burn, critical alerts, and upcoming deadlines. Before your first meeting of the day.",
    bullets: [
      "Portfolio health score updated in real time",
      "Budget and schedule variance across all projects",
      "One-click AI portfolio executive summary",
    ],
    screenshot: "/screenshots/portfolio-overview.png",
    alt: "Zophia Portfolio Overview",
    imageRight: true,
  },
  {
    eyebrow: "Execution & Delivery",
    headline: "Know what's on fire.\nFix it today.",
    body: "Execution health at a glance — overdue items, blocked tasks, decisions pending, and the work that can't slip. Prioritized for you every morning.",
    bullets: [
      "Execution health score with critical signals",
      "Kanban board with overdue and blocked flags",
      "Decisions and follow-ups tracked in one place",
    ],
    screenshot: "/screenshots/workboard-overview.png",
    alt: "Zophia Work Board",
    imageRight: false,
  },
  {
    eyebrow: "AI Project Intelligence",
    headline: "AI that reads\nbetween the lines.",
    body: "Zophia analyzes patterns across your project data — milestones, risks, actions, and team behavior — and tells you exactly what to do next.",
    bullets: [
      "Patterns AI detected: systemic risks, not just symptoms",
      "Ranked recommended interventions with urgency",
      "Executive Brief and Sponsor Note in one click",
    ],
    screenshot: "/screenshots/ai-insights-overview.png",
    alt: "Zophia AI Insights",
    imageRight: true,
  },
  {
    eyebrow: "Vantage AI Toolkit",
    headline: "Six AI tools for\nevery PM moment.",
    body: "From deep project analysis to stakeholder emails, Zophia's AI toolkit handles the prep work so you can focus on the decisions that matter.",
    bullets: [
      "Insight, Pulse, Radar, Briefing, Ghostwriter, Ripple",
      "Every tool runs on your live project data",
      "Quick Start prompts for the most common PM scenarios",
    ],
    screenshot: "/screenshots/vantage-overview.png",
    alt: "Zophia Vantage AI Toolkit",
    imageRight: false,
  },
];

function ScreenshotFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative">
      <div className="overflow-hidden rounded-2xl border border-white/[0.08] shadow-[0_32px_64px_rgba(0,0,0,0.6)]">
        <Image src={src} alt={alt} width={1920} height={1080} className="w-full" />
      </div>
      <div className="absolute -bottom-8 left-1/2 -z-10 h-24 w-3/4 -translate-x-1/2 rounded-full bg-indigo-600/15 blur-3xl" />
    </div>
  );
}

export function Features() {
  return (
    <section id="product" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-[family-name:var(--font-geist-sans)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Everything your PMO needs.{" "}
            <span className="text-zinc-500">Nothing it doesn't.</span>
          </h2>
          <p className="mt-4 text-lg text-zinc-400">
            One platform that replaces the status chase, the meeting prep, and the report writing.
          </p>
        </div>

        {/* Feature rows */}
        <div className="mt-24 space-y-32">
          {sections.map((s) => (
            <div
              key={s.eyebrow}
              className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20"
            >
              {s.imageRight ? (
                <>
                  <TextBlock section={s} />
                  <ScreenshotFrame src={s.screenshot} alt={s.alt} />
                </>
              ) : (
                <>
                  <div className="lg:order-last">
                    <TextBlock section={s} />
                  </div>
                  <div className="lg:order-first">
                    <ScreenshotFrame src={s.screenshot} alt={s.alt} />
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TextBlock({ section }: { section: (typeof sections)[number] }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
        {section.eyebrow}
      </p>
      <h3 className="mt-3 whitespace-pre-line font-[family-name:var(--font-geist-sans)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {section.headline}
      </h3>
      <p className="mt-4 text-lg leading-relaxed text-zinc-400">{section.body}</p>
      <ul className="mt-6 space-y-3">
        {section.bullets.map((b) => (
          <li key={b} className="flex items-start gap-3 text-sm">
            <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-indigo-500/20">
              <CheckIcon className="size-3 text-indigo-400" />
            </span>
            <span className="text-zinc-300">{b}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
