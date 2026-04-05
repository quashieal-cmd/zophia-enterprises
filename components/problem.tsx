const problems = [
  {
    stat: "70%",
    headline: "of projects miss deadlines or budgets",
    body: "Not because teams lack effort. Because warning signs were buried in spreadsheets, status emails, and meeting notes no one had time to read.",
  },
  {
    stat: "60%",
    headline: "of a PM's week is spent gathering status",
    body: "Chasing updates across tools, compiling reports, preparing for meetings that could have been a briefing. Intelligence work, not project work.",
  },
  {
    stat: "Too late",
    headline: "is when most risks get surfaced",
    body: "By the time a project shows up in a red status report, the window to intervene has already closed. Reactive PMOs lose. Proactive ones don't.",
  },
];

export function Problem() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-[family-name:var(--font-geist-sans)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Project management is broken.
            <br />
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              We fixed it.
            </span>
          </h2>
          <p className="mt-4 text-lg text-zinc-400">
            Most tools make you work harder to stay informed. Zophia watches your portfolio so you don't have to.
          </p>
        </div>

        <div className="mt-16 grid gap-px sm:grid-cols-3 rounded-2xl overflow-hidden border border-white/[0.06]">
          {problems.map((p, i) => (
            <div
              key={p.stat}
              className="relative bg-white/[0.02] p-8 hover:bg-white/[0.04] transition-colors"
            >
              {i < problems.length - 1 && (
                <div className="absolute right-0 top-8 bottom-8 w-px bg-white/[0.06] hidden sm:block" />
              )}
              <div className="font-[family-name:var(--font-geist-sans)] text-5xl font-bold text-indigo-400 sm:text-6xl">
                {p.stat}
              </div>
              <p className="mt-4 text-base font-semibold text-white">
                {p.headline}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
