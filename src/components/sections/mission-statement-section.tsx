import NavbarIcon1 from "../svgs/navbar-icon-1";
import type { ReactNode } from "react";
import NavbarIcon2 from "../svgs/navbar-icon-2";
import { Keyword } from "@/components/ui/keyword";

/**
 * @ployComponent
 * @ployComponentId mission-statement-section
 * @ployComponentType section
 * @ployComponentPattern cta
 * @ployComponentStatus stable
 * @ployComponentDescription Cinematic closing CTA for Nightowl AI (anchor id="mission"). Full-bleed close-crop artifact image blended into black, the mission statement set in large silver Cormorant serif, an outlined Request Access CTA, a mono fundraising note, and social glyph links. Single icy-blue signal accent.
 */
const SLIT_IMAGE =
  "https://storage.googleapis.com/ployai/29ab5b5b-8bd1-4d33-a65a-8cfe28044d4f/user/4dc5512f-ai-generated-1782319748392.png";

interface MissionStatementSectionProps {
  statement?: ReactNode;
  ctaLabel?: string;
  ctaHref?: string;
  fundraisingNote?: string;
}

export default function MissionStatementSection({
  statement,
  ctaLabel = "Request Access",
  ctaHref = "https://www.nightowl.com/",
  fundraisingNote = "Reg D 506(c) / Reg S — Fundraising now",
}: MissionStatementSectionProps) {
  return (
    <section
      id="mission"
      className="relative w-full overflow-hidden bg-black scroll-mt-16"
    >
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src={SLIT_IMAGE}
          alt="Close crop of the Nightowl artifact surface with an icy-blue light slit"
          className="w-full h-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/70 to-black" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 py-32 md:py-44 flex flex-col items-center text-center gap-9">
        <h2 className="font-heading font-medium leading-[1.05] tracking-tight text-balance text-ploy-neutral-inverse-50 text-[clamp(2.2rem,5vw,3.75rem)]">
          {statement ?? (
            <>
              Our mission is to expand human <Keyword>agency</Keyword> over AI.
            </>
          )}
        </h2>

        <a
          href={ctaHref}
          className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-ploy-neutral-inverse-50 border border-white/30 rounded-xl px-8 py-3.5 backdrop-blur-sm bg-white/[0.03] hover:border-ploy-accent-primary hover:text-ploy-accent-primary transition-colors duration-300"
        >
          {ctaLabel}
        </a>

        <span className="font-mono text-[0.62rem] uppercase tracking-[0.3em] text-ploy-neutral-inverse-400">
          {fundraisingNote}
        </span>

        <div className="flex items-center gap-3 pt-2">
          <a
            href="https://x.com/nightowlai_"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Nightowl AI on X"
            className="w-10 h-10 flex items-center justify-center rounded-xl border border-white/15 text-ploy-neutral-inverse-300 hover:text-ploy-neutral-inverse-50 hover:border-white/40 transition-colors duration-300"
          >
            <NavbarIcon1 />
          </a>
          <a
            href="https://www.linkedin.com/company/nightowlai/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Nightowl AI on LinkedIn"
            className="w-10 h-10 flex items-center justify-center rounded-xl border border-white/15 text-ploy-neutral-inverse-300 hover:text-ploy-neutral-inverse-50 hover:border-white/40 transition-colors duration-300"
          >
            <NavbarIcon2 />
          </a>
        </div>
      </div>
    </section>
  );
}
