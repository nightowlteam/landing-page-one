import { useRef, useState } from "react";
import NavbarIcon1 from "../svgs/navbar-icon-1";
import NavbarIcon2 from "../svgs/navbar-icon-2";

/**
 * @ployComponent
 * @ployComponentId navbar
 * @ployComponentType component
 * @ployComponentPattern navbar
 * @ployComponentStatus stable
 * @ployComponentDescription Fixed top navigation for the cinematic Nightowl redesign: silver wordmark logo left, centered mono nav links, an outlined Request Access button, social glyphs, and a small icy-blue status dot. Monochrome black/silver with a single blue signal accent. Center nav links use the GlassNavLink sub-component: a frosted glassmorphism pill that fades in on hover with a cursor-following icy-blue sheen and a tactile press (scale + accent border) reaction on click.
 */
const NAV_LINKS = [
  { label: "Platform", href: "#platform" },
  { label: "Token", href: "#token" },
  { label: "Security", href: "#security" },
  { label: "Mission", href: "#mission" },
];

function GlassNavLink({ label, href }: { label: string; href: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [pressed, setPressed] = useState(false);

  function handleMove(e: React.MouseEvent<HTMLAnchorElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  }

  return (
    <a
      ref={ref}
      href={href}
      onMouseMove={handleMove}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      className={
        "group relative isolate overflow-hidden rounded-lg px-3.5 py-2 " +
        "font-mono text-[0.7rem] uppercase tracking-[0.18em] " +
        "text-ploy-neutral-inverse-400 transition-all duration-300 ease-out " +
        "hover:text-ploy-neutral-inverse-50 " +
        (pressed ? "scale-[0.93]" : "scale-100")
      }
    >
      {/* Frosted glass layer */}
      <span
        aria-hidden
        className={
          "pointer-events-none absolute inset-0 rounded-lg border backdrop-blur-md " +
          "opacity-0 transition-all duration-300 ease-out group-hover:opacity-100 " +
          "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16),0_10px_30px_-12px_rgba(0,0,0,0.7)] " +
          (pressed
            ? "bg-white/[0.13] border-ploy-accent-primary/45"
            : "bg-white/[0.06] border-white/10")
        }
      />
      {/* Cursor-following icy-blue sheen */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-lg opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(110px circle at var(--mx, 50%) var(--my, 50%), color-mix(in oklch, var(--ploy-accent-primary) 38%, transparent), transparent 62%)",
        }}
      />
      <span className="relative z-10">{label}</span>
    </a>
  );
}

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

        <nav className="hidden md:flex items-center gap-1.5 absolute left-1/2 -translate-x-1/2">
          {NAV_LINKS.map((link) => (
            <GlassNavLink key={link.label} label={link.label} href={link.href} />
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
