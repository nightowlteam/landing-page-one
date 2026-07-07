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
const NAV_LINKS: {
  label: string;
  href: string;
  sheenColor?: string;
  textClass?: string;
}[] = [
  // Parliament: neon-green label (dim at rest, bright on hover) plus a neon-green
  // hover glow, matching the "Parliament Marketplace" label color.
  {
    label: "Parliament",
    href: "#security",
    sheenColor: "#39FF14",
    textClass: "text-[#39FF14]/60 hover:text-[#39FF14]",
  },
  { label: "Platform", href: "#platform" },
  { label: "Mission", href: "#mission" },
  // Token: cyan hover glow AND the word itself lights up bright neon cyan on hover,
  // matching the NIGHTOWL wordmark's #47FFFF proximity glow (layered text-shadow).
  {
    label: "Token",
    href: "#token",
    sheenColor: "#47FFFF",
    textClass:
      "text-ploy-neutral-inverse-300 transition-[color,text-shadow] duration-300 hover:text-[#47FFFF] hover:[text-shadow:0_0_4px_#47FFFF,0_0_12px_#47FFFF]",
  },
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
      <div className="relative w-[calc(100%-3rem)] max-w-4xl mx-auto h-16 flex items-center justify-between">
        <a href="/" aria-label="Nightowl AI" className="absolute left-0 md:left-auto md:right-full top-1/2 -translate-y-1/2 md:pr-3 flex items-center shrink-0">
          <NightowlWordmark className="h-5 w-auto overflow-visible" />
        </a>

        <nav className="hidden md:flex items-center gap-1.5 absolute left-1/2 -translate-x-1/2">
          {NAV_LINKS.map((link) => (
            <GlassLink
              key={link.label}
              href={link.href}
              surface
              sheenSize={110}
              sheenColor={link.sheenColor}
              className={`rounded-lg px-4 py-2 font-mono text-[0.78rem] uppercase tracking-[0.16em] ${
                link.textClass ??
                "text-ploy-neutral-inverse-300 hover:text-ploy-neutral-inverse-50"
              }`}
            >
              {link.label}
            </GlassLink>
          ))}
          {/* $OWL credit-balance indicator — static neon-cyan, alludes to the OWL
              credit balance a user carries once logged in. Bars read as a battery
              filled to 100% (favicon-style ascending bar graph). */}
          <span
            aria-label="OWL balance"
            className="ml-1 flex items-center gap-1.5 px-3 py-2 font-mono text-[0.78rem] uppercase tracking-[0.16em] text-[#47FFFF] [text-shadow:0_0_4px_#47FFFF80,0_0_10px_#47FFFF40]"
          >
            <span>$OWL&nbsp;:</span>
            <svg
              viewBox="0 0 20 11"
              className="h-3 w-[1.4rem] [filter:drop-shadow(0_0_3px_#47FFFF)]"
              aria-hidden
            >
              {/* battery shell + terminal nub */}
              <rect x="0.6" y="1.1" width="16.4" height="8.8" rx="1.8" fill="none" stroke="#47FFFF" strokeWidth="1" />
              <rect x="18" y="3.4" width="1.8" height="4.2" rx="0.7" fill="#47FFFF" />
              {/* four charge segments (full) */}
              <rect x="2.2" y="2.8" width="2.9" height="5.4" rx="0.5" fill="#47FFFF" />
              <rect x="5.7" y="2.8" width="2.9" height="5.4" rx="0.5" fill="#47FFFF" />
              <rect x="9.2" y="2.8" width="2.9" height="5.4" rx="0.5" fill="#47FFFF" />
              <rect x="12.7" y="2.8" width="2.9" height="5.4" rx="0.5" fill="#47FFFF" />
            </svg>
          </span>
        </nav>

        <div className="absolute right-0 md:right-auto md:left-full top-1/2 w-max -translate-y-1/2 md:pl-3 flex items-center gap-4">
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
            sheenSize={110}
            className="whitespace-nowrap rounded-lg border border-ploy-accent-primary px-2.5 py-1.5 text-[0.6rem] tracking-[0.08em] md:px-4 md:py-2 md:text-[0.78rem] md:tracking-[0.16em] font-mono font-bold uppercase text-white"
          >
            Login / Sign up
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
