import Image from "next/image";
import { ArrowRightIcon, SparklesIcon } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-0">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 h-[600px] w-[1000px] -translate-x-1/2 rounded-full bg-indigo-600/10 blur-[120px]" />
        <div className="absolute top-40 right-1/4 h-[300px] w-[500px] rounded-full bg-purple-600/8 blur-[100px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Badge */}
        <div className="mb-6 flex justify-center">
          <div className="flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm text-indigo-300">
            <SparklesIcon className="size-3.5" />
            Powered by Claude AI
          </div>
        </div>

        {/* Headline */}
        <h1 className="mx-auto max-w-4xl text-center font-[family-name:var(--font-geist-sans)] text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
          Your projects have{" "}
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
            blind spots.
          </span>
          <br />
          <span className="text-zinc-300">We find them.</span>
        </h1>

        {/* Subtext */}
        <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-relaxed text-zinc-400">
          Zophia Project Intelligence monitors your portfolio 24/7, surfaces risks before they escalate, preps you for every meeting, and writes the communications your stakeholders actually need.
        </p>

        {/* CTAs */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="https://zophiaintel.com/sign-up"
            className="flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-indigo-500 hover:shadow-[0_0_24px_rgba(99,102,241,0.4)]"
          >
            Start Free
            <ArrowRightIcon className="size-4" />
          </a>
          <a
            href="#product"
            className="flex items-center gap-2 rounded-lg border border-white/10 px-6 py-3 text-sm font-medium text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
          >
            See it in action
          </a>
        </div>

        {/* Hero screenshot */}
        <div className="relative mx-auto mt-16 max-w-6xl">
          {/* Glow behind image */}
          <div className="absolute -inset-x-4 -top-4 -z-10 h-1/2 bg-indigo-600/10 blur-3xl" />

          <div className="overflow-hidden rounded-t-2xl border border-b-0 border-white/[0.08] shadow-[0_-4px_32px_rgba(0,0,0,0.5),0_32px_64px_rgba(0,0,0,0.4)]">
            <Image
              src="/screenshots/hq-overview.png"
              alt="Zophia Project Intelligence — Command Center"
              width={1920}
              height={1080}
              className="w-full"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
