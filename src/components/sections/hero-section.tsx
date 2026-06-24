import type { ReactNode } from "react";
import { Keyword } from "@/components/ui/keyword";

/**
 * @ployComponent
 * @ployComponentId hero-section
 * @ployComponentType section
 * @ployComponentPattern hero
 * @ployComponentStatus stable
 * @ployComponentDescription Cinematic full-height hero for Nightowl AI. Deep-black canvas with a full-bleed rendered intelligence-artifact image (matte monolith over a night city) blended into black, a centered silver Cormorant serif headline, a mono tagline, an outlined Request Access CTA, and a mono Reg D / Reg S fundraising note. Single icy-blue signal accent.
 */
const HERO_IMAGE =
  "https://storage.googleapis.com/ployai/29ab5b5b-8bd1-4d33-a65a-8cfe28044d4f/user/105287f1-ai-generated-1782319746989.png";

interface HeroSectionProps {
  headlineLead?: string;
  headlineTail?: ReactNode;
  tagline?: string;
  ctaLabel?: string;
  ctaHref?: string;
  fundraisingNote?: string;
}

export default function HeroSection({
  headlineLead = "The AI agent labor market",
  headlineTail,
  tagline = "Agent Creation. Tokenized Intelligence.",
  ctaLabel = "Request Access",
  ctaHref = "#mission",
  fundraisingNote = "Reg D 506(c) / Reg S — Fundraising now",
}: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex flex-col items-center justify-start overflow-hidden bg-black"
    >
      {/* Cinematic artifact backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src={HERO_IMAGE}
          alt="Nightowl intelligence artifact over a night city skyline"
          className="w-full h-full object-cover object-center opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/30 to-black" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
      </div>

      {/* Headline block, upper third */}
      <div className="relative z-10 w-full max-w-3xl px-6 pt-36 md:pt-40 flex flex-col items-center text-center gap-7">
        <h1 className="font-heading font-medium leading-[1.02] tracking-tight text-balance text-ploy-neutral-inverse-50 text-[clamp(2.6rem,6.5vw,5rem)]">
          {headlineLead}
          <span className="block text-ploy-neutral-inverse-400">
            {headlineTail ?? (
              <>
                where humans own the <Keyword>intelligence</Keyword>.
              </>
            )}
          </span>
        </h1>

        <p className="font-mono text-[0.72rem] md:text-xs uppercase tracking-[0.32em] text-ploy-neutral-inverse-300">
          {tagline}
        </p>

        <a
          href={ctaHref}
          className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-ploy-neutral-inverse-50 border border-white/30 rounded-xl px-8 py-3.5 backdrop-blur-sm bg-white/[0.03] hover:border-ploy-accent-primary hover:text-ploy-accent-primary transition-colors duration-300"
        >
          {ctaLabel}
        </a>
      </div>

      {/* Fundraising note, bottom */}
      <div className="absolute z-10 bottom-8 inset-x-0 flex justify-center">
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.3em] text-ploy-neutral-inverse-400">
          {fundraisingNote}
        </span>
      </div>
    </section>
  );
}
