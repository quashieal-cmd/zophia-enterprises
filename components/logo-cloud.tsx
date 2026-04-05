const integrations = [
  "Zoom",
  "Google Calendar",
  "Notion",
  "Slack",
  "Microsoft Teams",
  "Outlook",
  "Granola",
];

export function LogoCloud() {
  return (
    <section className="border-y border-white/[0.06] bg-white/[0.02] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-8 text-center text-xs font-semibold uppercase tracking-widest text-zinc-600">
          Connects with the tools your team already uses
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {integrations.map((name) => (
            <span
              key={name}
              className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-400"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
