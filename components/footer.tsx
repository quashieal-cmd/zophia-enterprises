const links = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Sign Up", href: "https://zophiaintel.com/sign-up" },
  ],
  Company: [
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
    { label: "Careers", href: "#contact" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "https://zophiaintel.com/settings/support/legal?tab=privacy" },
    { label: "Terms of Service", href: "https://zophiaintel.com/settings/support/legal?tab=terms" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-white/[0.01]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <a href="/" className="flex items-center gap-2.5">
              <div className="flex size-7 items-center justify-center rounded-md bg-gradient-to-br from-indigo-500 to-purple-600 text-sm font-bold text-white">
                Z
              </div>
              <span className="font-[family-name:var(--font-geist-sans)] text-sm font-semibold text-white">
                Zophia Enterprises
              </span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">
              AI-powered intelligence tools for the modern enterprise.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-600">
                {title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-sm text-zinc-500 transition-colors hover:text-zinc-300"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 sm:flex-row">
          <p className="text-xs text-zinc-700">
            &copy; 2026 Zophia Enterprises LLC. All rights reserved.
          </p>
          <p className="text-xs text-zinc-700">
            Zophia Project Intelligence is a product of Zophia Enterprises LLC.
          </p>
        </div>
      </div>
    </footer>
  );
}
