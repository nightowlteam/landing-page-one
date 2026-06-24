import NavbarIcon1 from "../svgs/navbar-icon-1";
import NavbarIcon2 from "../svgs/navbar-icon-2";

/**
 * @ployComponent
 * @ployComponentId navbar
 * @ployComponentType component
 * @ployComponentPattern navbar
 * @ployComponentStatus stable
 * @ployComponentDescription Fixed top navigation for the cinematic Nightowl redesign: silver wordmark logo left, centered mono nav links, an outlined Request Access button, social glyphs, and a small icy-blue status dot. Monochrome black/silver with a single blue signal accent.
 */
const NAV_LINKS = [
  { label: "Platform", href: "#platform" },
  { label: "Token", href: "#token" },
  { label: "Security", href: "#security" },
  { label: "Mission", href: "#mission" },
];

export default function Navbar() {
  return (
    <header className="fixed z-[1000] top-0 inset-x-0 border-b border-white/10 bg-black/50 backdrop-blur-xl">
      <div className="max-w-screen-xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="/" aria-label="Nightowl AI" className="flex items-center shrink-0">
          <img
            alt="Nightowl AI"
            width="185"
            height="19"
            src="https://storage.googleapis.com/ployai/29ab5b5b-8bd1-4d33-a65a-8cfe28044d4f/user/bcdaf50d-nightowlai-wordmark-white-clean.svg"
            className="h-5 w-auto object-contain"
          />
        </a>

        <nav className="hidden md:flex items-center gap-9 absolute left-1/2 -translate-x-1/2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-ploy-neutral-inverse-400 hover:text-ploy-neutral-inverse-50 transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2">
            <a
              href="https://x.com/nightowlai_"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Nightowl AI on X"
              className="text-ploy-neutral-inverse-400 hover:text-ploy-neutral-inverse-50 transition-colors duration-300 w-8 h-8 flex items-center justify-center"
            >
              <NavbarIcon1 />
            </a>
            <a
              href="https://www.linkedin.com/company/nightowlai/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Nightowl AI on LinkedIn"
              className="text-ploy-neutral-inverse-400 hover:text-ploy-neutral-inverse-50 transition-colors duration-300 w-8 h-8 flex items-center justify-center"
            >
              <NavbarIcon2 />
            </a>
          </div>
          <a
            href="#mission"
            className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-ploy-neutral-inverse-50 border border-white/25 rounded-lg px-4 py-2 hover:border-ploy-accent-primary hover:text-ploy-accent-primary transition-colors duration-300"
          >
            Request Access
          </a>
          <span
            aria-hidden
            className="hidden lg:block w-1.5 h-1.5 rounded-full bg-ploy-accent-primary shadow-[0_0_8px_2px_var(--ploy-accent-primary)]"
          />
        </div>
      </div>
    </header>
  );
}
