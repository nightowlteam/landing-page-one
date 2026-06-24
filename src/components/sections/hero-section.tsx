import { motion, MotionConfig } from "motion/react";
import { ChevronDown } from "lucide-react";
import { GlassLink } from "@/components/ui/glass-link";

/**
 * @ployComponent
 * @ployComponentId hero-section
 * @ployComponentType section
 * @ployComponentPattern hero
 * @ployComponentStatus stable
 * @ployComponentDescription Cinematic hero for Nightowl AI. Deep-black canvas: the headline, tagline, Request Access CTA, and Reg D / Reg S note sit in a dark top zone, then the FULL original intelligence-artifact image (matte owl monolith over a night city) is shown full-width below the CTA. The image is pulled up behind the header (-mt) so the monolith keeps its position while the whole original sky is revealed, with a tall fade from the very top of the image into the black header zone; the city/podium rolls past the fold and a scroll cue anchors to the bottom of the first viewport. Backdrop is animated (motion/react, MotionConfig reducedMotion="never" so the ambient loop always plays): slow Ken Burns drift/zoom, a calm neon-magenta (#FC0199) glow pulsing at the monolith slit (0.4 peak / 4s), and two drifting fog layers. The CTA carries a matching slow magenta halo pulse (.ploy-cta-pulse). Single neon-magenta signal accent.
 */
const HERO_IMAGE =
  "https://storage.googleapis.com/ployai/29ab5b5b-8bd1-4d33-a65a-8cfe28044d4f/user/105287f1-ai-generated-1782319746989.png";

interface HeroSectionProps {
  headlineLead?: string;
  headlineTail?: string;
  tagline?: string;
  ctaLabel?: string;
  ctaHref?: string;
  fundraisingNote?: string;
}

export default function HeroSection({
  headlineLead = "The AI agent labor market",
  headlineTail = "where humans own the intelligence.",
  tagline = "Agent Creation. Tokenized Intelligence.",
  ctaLabel = "Request Access",
  ctaHref = "#mission",
  fundraisingNote = "Reg D 506(c) / Reg S — Fundraising now",
}: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative isolate w-full min-h-screen flex flex-col items-center overflow-hidden bg-black"
    >
      {/* Headline block in the dark top zone */}
      <div className="relative z-20 w-full max-w-4xl px-6 pt-36 md:pt-40 flex flex-col items-center text-center gap-7">
        <h1 className="font-heading font-normal leading-[1.08] tracking-tight text-ploy-neutral-inverse-50 text-[clamp(1.8rem,4.2vw,2.5rem)]">
          <span className="block">{headlineLead}</span>
          <span className="block text-ploy-neutral-inverse-400">
            {headlineTail}
          </span>
        </h1>

        <p className="font-mono text-[0.78rem] uppercase tracking-[0.3em] text-ploy-neutral-inverse-300">
          {tagline}
        </p>

        <GlassLink
          href={ctaHref}
          surface
          className="ploy-cta-pulse font-mono text-[0.78rem] uppercase tracking-[0.2em] text-ploy-neutral-inverse-50 rounded-xl px-8 py-3.5 hover:text-ploy-accent-primary"
        >
          {ctaLabel}
        </GlassLink>
      </div>

      {/* Full original artifact image, pulled up behind the header (-mt) so the monolith
         keeps its position while the whole original sky is revealed; a tall fade from the
         very top keeps the headline/CTA legible. City/podium rolls past the fold.
         reducedMotion="never" so the ambient loop always plays. */}
      <MotionConfig reducedMotion="never">
        <div className="relative z-0 w-full -mt-[24%] overflow-hidden">
          {/* Slow Ken Burns drift/zoom on the full still. The image is scaled up
             (w-[132%]) and pulled up so the atmospheric sky/fog band fills the space
             above the monolith (behind the headline) while the monolith holds position. */}
          <motion.img
            src={HERO_IMAGE}
            alt="Nightowl intelligence artifact over a night city skyline"
            className="block w-[132%] max-w-none -ml-[16%] h-auto opacity-90 will-change-transform"
            initial={{ scale: 1.04, x: 0, y: 0 }}
            animate={{ scale: [1.04, 1.11, 1.04], x: [0, -22, 0], y: [0, 12, 0] }}
            transition={{ duration: 23, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Pulsing magenta glow at the monolith slit / owl eyes */}
          <motion.div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(16% 24% at 50% 54%, rgba(252,1,153,0.7), rgba(252,1,153,0.16) 45%, transparent 70%)",
              mixBlendMode: "screen",
            }}
            initial={{ opacity: 0.2, scale: 0.95 }}
            animate={{ opacity: [0.2, 0.4, 0.2], scale: [0.95, 1.08, 0.95] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Drifting light/fog — layer 1 */}
          <motion.div
            aria-hidden
            className="absolute -inset-x-1/2 inset-y-0"
            style={{
              background:
                "radial-gradient(45% 50% at 30% 60%, rgba(255,255,255,0.12), transparent 60%)",
            }}
            initial={{ x: "-12%" }}
            animate={{ x: ["-12%", "14%", "-12%"] }}
            transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Drifting light/fog — layer 2 (denser, opposite drift) */}
          <motion.div
            aria-hidden
            className="absolute -inset-x-1/2 inset-y-0"
            style={{
              background:
                "radial-gradient(40% 50% at 70% 50%, rgba(255,255,255,0.09), transparent 58%)",
            }}
            initial={{ x: "12%" }}
            animate={{ x: ["12%", "-14%", "12%"] }}
            transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Light legibility scrim over the top so the atmospheric sky/haze stays
             visible behind the headline (instead of a solid black wash) while still
             keeping the silver type readable. */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[58%] bg-gradient-to-b from-black/85 via-black/35 to-transparent" />
          {/* Tight, distinct blend at the very bottom edge only (~1in), so the
             beautiful base of the photo stays intact and just melts the last sliver
             into the black background below. */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[12%] bg-gradient-to-t from-black to-transparent" />
        </div>
      </MotionConfig>

      {/* Reg D / Reg S note + scroll cue anchored near the bottom of the first viewport,
         lifted just above the Platform reveal so they stay clear of it. */}
      <div className="pointer-events-none absolute top-0 inset-x-0 h-screen z-20 flex flex-col items-center justify-end gap-5 pb-[14vh]">
        <span className="rounded-lg bg-black/50 px-4 py-2 font-mono text-[0.78rem] uppercase tracking-[0.28em] text-ploy-neutral-inverse-300">
          {fundraisingNote}
        </span>
        <motion.a
          href="#platform"
          aria-label="Scroll to explore"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="pointer-events-auto text-ploy-neutral-inverse-300 hover:text-ploy-accent-primary transition-colors duration-300"
        >
          <motion.span
            className="block"
            animate={{ y: [0, 9, 0] }}
            transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="w-8 h-8" strokeWidth={1.25} />
          </motion.span>
        </motion.a>
      </div>
    </section>
  );
}
