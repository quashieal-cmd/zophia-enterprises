import { LinkIcon } from "lucide-react";

export function About() {
  return (
    <section id="about" className="border-t border-white/[0.06] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-[family-name:var(--font-geist-sans)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Our mission
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-zinc-400">
            Project managers spend more time gathering information than acting on it. We believe AI should handle the watching, so leaders can focus on the doing. Zophia Enterprises is building the intelligence layer that every project deserves.
          </p>
        </div>

        {/* Founder card */}
        <div className="mx-auto mt-14 flex justify-center">
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-8 text-center">
            <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-white/[0.06] text-2xl font-bold text-zinc-400">
              A
            </div>
            <h3 className="mt-4 font-[family-name:var(--font-geist-sans)] text-lg font-semibold text-white">
              Founder & CEO
            </h3>
            <p className="text-sm text-zinc-500">Zophia Enterprises LLC</p>
            <a
              href="#"
              className="mt-3 inline-flex items-center gap-1.5 text-sm text-indigo-400 transition-colors hover:text-indigo-300"
            >
              <LinkIcon className="size-3.5" />
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
