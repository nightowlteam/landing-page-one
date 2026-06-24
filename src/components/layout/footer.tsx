/**
 * @ployComponent
 * @ployComponentId footer
 * @ployComponentType component
 * @ployComponentPattern footer
 * @ployComponentStatus stable
 * @ployComponentDescription Static (non-fixed) footer for the Nightowl redesign. Silver wordmark, mono nav links, and company attribution / copyright on black with a hairline top border. Replaces the original fixed overlay footer.
 */
const FOOTER_LINKS = [
  { label: "Platform", href: "#platform" },
  { label: "Token", href: "#token" },
  { label: "Security", href: "#security" },
  { label: "Mission", href: "#mission" },
];

export default function Footer() {
  return (
    <footer className="relative w-full bg-black border-t border-white/10">
      <div className="max-w-screen-xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <a href="/" aria-label="Nightowl AI" className="flex items-center">
            <img
              alt="Nightowl AI"
              width="185"
              height="19"
              src="https://storage.googleapis.com/ployai/29ab5b5b-8bd1-4d33-a65a-8cfe28044d4f/user/bcdaf50d-nightowlai-wordmark-white-clean.svg"
              className="h-5 w-auto object-contain"
            />
          </a>
          <nav className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-ploy-neutral-inverse-400 hover:text-ploy-neutral-inverse-50 transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-ploy-neutral-inverse-500">
            Built by the Nightowls at Nightowl AI Inc.
          </span>
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-ploy-neutral-inverse-500">
            © 2026 Nightowl AI Inc. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
