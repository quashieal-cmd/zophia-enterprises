const ventures = [
  {
    name: "Zophia",
    tagline: "Project Intelligence",
    description:
      "AI-powered project intelligence that monitors your portfolio 24/7, detects risks before they escalate, and keeps every stakeholder informed.",
    status: "live",
    href: "https://zophiaintel.com",
    accent: "indigo",
  },
  {
    name: "Den of the Wolves",
    tagline: "Coming Soon",
    description:
      "The next venture from Zophia Enterprises. Details coming soon.",
    status: "soon",
    href: "#",
    accent: "amber",
  },
];

export function Ventures() {
  return (
    <section className="border-t border-white/[0.06] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-[family-name:var(--font-geist-sans)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Built under one roof
          </h2>
          <p className="mt-4 text-lg text-zinc-400">
            Zophia Enterprises is building a portfolio of AI-powered tools for the modern enterprise.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-3xl gap-4 sm:grid-cols-2">
          {ventures.map((v) => (
            <a
              key={v.name}
              href={v.href}
              className={`group relative overflow-hidden rounded-2xl border p-8 transition-all ${
                v.status === "live"
                  ? "border-indigo-500/20 bg-indigo-600/5 hover:border-indigo-500/40 hover:bg-indigo-600/10"
                  : "border-white/[0.06] bg-white/[0.02] cursor-default"
              }`}
            >
              {/* Status badge */}
              <div className="mb-4 flex items-center gap-2">
                {v.status === "live" ? (
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-indigo-400">
                    <span className="size-1.5 rounded-full bg-indigo-400" />
                    Live
                  </span>
                ) : (
                  <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-xs font-semibold text-amber-400">
                    Coming Soon
                  </span>
                )}
              </div>

              <h3 className="font-[family-name:var(--font-geist-sans)] text-xl font-bold text-white">
                {v.name}
              </h3>
              <p className="mt-0.5 text-xs font-semibold uppercase tracking-widest text-zinc-600">
                {v.tagline}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {v.description}
              </p>

              {v.status === "live" && (
                <div className="mt-6 text-xs font-semibold text-indigo-400 transition-colors group-hover:text-indigo-300">
                  Visit Zophia →
                </div>
              )}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
