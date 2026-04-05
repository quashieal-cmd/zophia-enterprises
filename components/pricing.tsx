import { CheckIcon } from "lucide-react";

const tiers = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Get started with the basics",
    highlighted: false,
    features: [
      "Up to 2 projects",
      "Up to 3 members",
      "RAID logs & milestones",
      "Basic health scoring",
      "50 AI messages/month",
    ],
    cta: "Start Free",
    href: "https://zophiaintel.com/sign-up",
  },
  {
    name: "Pro",
    price: "$29.99",
    period: "/user/month",
    description: "For teams that move fast",
    highlighted: true,
    features: [
      "Unlimited projects",
      "Unlimited members",
      "Unlimited AI chat",
      "AI meeting summaries",
      "AI status reports",
      "Document intelligence",
      "Predictive risk insights",
      "Advanced health analytics",
      "10 GB storage",
    ],
    cta: "Start Pro Trial",
    href: "https://zophiaintel.com/sign-up?plan=pro",
  },
  {
    name: "AI Portfolio",
    price: "$49.99",
    period: "/user/month",
    description: "For program leaders and PMOs",
    highlighted: false,
    features: [
      "Everything in Pro",
      "Multi-project portfolios",
      "Portfolio analytics",
      "Advanced team insights",
      "Cross-project intelligence",
      "Executive briefings",
    ],
    cta: "Start Portfolio Trial",
    href: "https://zophiaintel.com/sign-up?plan=portfolio",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For organizations at scale",
    highlighted: false,
    features: [
      "Everything in AI Portfolio",
      "Dedicated support",
      "Custom integrations",
      "Advanced security",
      "SSO & compliance",
      "Admin controls",
    ],
    cta: "Contact Sales",
    href: "#contact",
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-[family-name:var(--font-geist-sans)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-lg text-zinc-400">
            Start free. Scale when you're ready. No surprises.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative flex flex-col rounded-2xl border p-6 transition-all ${
                tier.highlighted
                  ? "border-indigo-500/50 bg-indigo-600/10 shadow-[0_0_40px_rgba(99,102,241,0.15)]"
                  : "border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.05]"
              }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="rounded-full bg-indigo-600 px-3 py-0.5 text-xs font-semibold text-white">
                    Most Popular
                  </span>
                </div>
              )}

              <div>
                <h3 className="text-sm font-semibold text-white">{tier.name}</h3>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="font-[family-name:var(--font-geist-sans)] text-3xl font-bold text-white">
                    {tier.price}
                  </span>
                  {tier.period && (
                    <span className="text-xs text-zinc-500">{tier.period}</span>
                  )}
                </div>
                <p className="mt-1 text-xs text-zinc-500">{tier.description}</p>
              </div>

              <ul className="mt-6 flex-1 space-y-2.5">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <CheckIcon className="mt-0.5 size-3.5 shrink-0 text-indigo-400" />
                    <span className="text-zinc-300">{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href={tier.href}
                className={`mt-8 block rounded-lg px-4 py-2.5 text-center text-sm font-semibold transition-all ${
                  tier.highlighted
                    ? "bg-indigo-600 text-white hover:bg-indigo-500"
                    : "border border-white/10 text-zinc-300 hover:border-white/20 hover:text-white"
                }`}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
