import NightowlWordmark from "../svgs/nightowl-wordmark";
import NavbarIcon1 from "../svgs/navbar-icon-1";
import NavbarIcon2 from "../svgs/navbar-icon-2";
import { GlassLink } from "@/components/ui/glass-link";

/**
 * @ployComponent
 * @ployComponentId navbar
 * @ployComponentType component
 * @ployComponentPattern navbar
 * @ployComponentStatus stable
 * @ployComponentDescription Fixed top navigation for the cinematic Nightowl redesign: silver wordmark logo left, centered mono nav links, an outlined Request Access button, social glyphs, and a small neon-magenta status dot. Monochrome black/silver with a single neon-magenta signal accent. Center links, the Request Access CTA, and the social-icon buttons all use the shared GlassLink component — frosted glassmorphism that fades in on hover with a cursor-following neon-magenta sheen and a tactile press (scale + accent border) reaction.
 */
const NAV_LINKS = [
  { label: "Platform", href: "#platform" },
  { label: "Token", href: "#token" },
  { label: "Security", href: "#security" },
  { label: "Mission", href: "#mission" },
];

export default function Navbar() {
  return (
    <header className="fixed z-[1000] top-0 inset-x-0 border-b border-white/10">
      {/* Frosted backdrop lives on its own layer BEHIND the content. Putting backdrop-blur
          on the header itself rasterizes its children (the wordmark) into the blurred
          compositing layer, which softens curved/diagonal glyphs (the O and W) on Chrome.
          Isolating it here keeps the same glass effect while the logo/nav paint crisp. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-black/50 backdrop-blur-xl"
      />
      <div className="relative max-w-screen-xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="/" aria-label="Nightowl AI" className="flex items-center shrink-0">
          <NightowlWordmark className="h-5 w-auto overflow-visible" />
        </a>

        <nav className="hidden md:flex items-center gap-1.5 absolute left-1/2 -translate-x-1/2">
          {NAV_LINKS.map((link) => (
            <GlassLink
              key={link.label}
              href={link.href}
              surface
              sheenSize={110}
              className="rounded-lg px-4 py-2 font-mono text-[0.78rem] uppercase tracking-[0.16em] text-ploy-neutral-inverse-300 hover:text-ploy-neutral-inverse-50"
            >
              {link.label}
            </GlassLink>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-1.5">
            <GlassLink
              href="https://x.com/nightowlai_"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Nightowl AI on X"
              surface
              sheenSize={70}
              className="rounded-lg w-9 h-9 text-ploy-neutral-inverse-400 hover:text-ploy-neutral-inverse-50"
            >
              <NavbarIcon1 />
            </GlassLink>
            <GlassLink
              href="https://www.linkedin.com/company/nightowlai/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Nightowl AI on LinkedIn"
              surface
              sheenSize={70}
              className="rounded-lg w-9 h-9 text-ploy-neutral-inverse-400 hover:text-ploy-neutral-inverse-50"
            >
              <NavbarIcon2 />
            </GlassLink>
          </div>
          <GlassLink
            href="#mission"
            surface
            className="font-mono text-[0.78rem] uppercase tracking-[0.16em] text-ploy-neutral-inverse-50 rounded-lg px-4 py-2 hover:text-ploy-accent-primary"
          >
            Login / Sign up
          </GlassLink>
          <GlassLink
            href="#hero"
            className="bg-ploy-accent-primary text-black font-bold font-accent text-[0.78rem] uppercase tracking-[0.16em] rounded-lg px-4 py-2 hover:opacity-90"
          >
            Hatch
          </GlassLink>
          <span
            aria-hidden
            className="hidden lg:block w-1.5 h-1.5 rounded-full bg-ploy-accent-primary shadow-[0_0_8px_2px_var(--ploy-accent-primary)]"
          />
        </div>
      </div>
    </header>
  );
}
