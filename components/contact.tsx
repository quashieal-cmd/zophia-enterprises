"use client";

import { useState } from "react";
import { SendIcon, CheckIcon } from "lucide-react";

const stats = [
  { value: "$15B+", label: "PM software market by 2030" },
  { value: "60%", label: "of PM time spent on admin tasks" },
  { value: "70%", label: "of projects miss deadlines or budgets" },
  { value: "AI-first", label: "Built on Claude, not bolted on" },
];

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.06] py-24 sm:py-32"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 h-[400px] w-[600px] rounded-full bg-indigo-600/8 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left: copy + stats */}
          <div>
            <h2 className="font-[family-name:var(--font-geist-sans)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Building the future of{" "}
              <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                project intelligence
              </span>
            </h2>
            <p className="mt-4 text-lg text-zinc-400">
              The global project management software market is projected to reach $15.08B by 2030. Yet most tools still rely on manual reporting and reactive firefighting. Zophia is different.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-3">
              {stats.map((s) => (
                <div
                  key={s.value}
                  className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-4"
                >
                  <div className="font-[family-name:var(--font-geist-sans)] text-2xl font-bold text-indigo-400">
                    {s.value}
                  </div>
                  <p className="mt-1 text-xs text-zinc-500">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-8">
            <h3 className="font-[family-name:var(--font-geist-sans)] text-lg font-semibold text-white">
              Get in touch
            </h3>
            <p className="mt-1 text-sm text-zinc-500">
              Interested in investing or partnering? Let's talk.
            </p>

            {submitted ? (
              <div className="mt-8 flex flex-col items-center gap-3 py-8 text-center">
                <div className="flex size-12 items-center justify-center rounded-full bg-indigo-600/20 text-indigo-400">
                  <CheckIcon className="size-6" />
                </div>
                <p className="font-semibold text-white">Message sent!</p>
                <p className="text-sm text-zinc-500">
                  We'll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {["Name", "Email", "Company"].map((field) => (
                  <div key={field}>
                    <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                      {field}
                    </label>
                    <input
                      type={field === "Email" ? "email" : "text"}
                      required={field !== "Company"}
                      placeholder={
                        field === "Email"
                          ? "you@company.com"
                          : field === "Name"
                            ? "Your full name"
                            : "Your company name"
                      }
                      className="h-10 w-full rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>
                ))}
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                    Message
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Tell us about your interest..."
                    className="w-full rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <input
                    id="pitch"
                    type="checkbox"
                    className="size-4 rounded border-zinc-700 accent-indigo-500"
                  />
                  <label htmlFor="pitch" className="text-sm text-zinc-400">
                    Request pitch deck
                  </label>
                </div>
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white transition-all hover:bg-indigo-500"
                >
                  <SendIcon className="size-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
