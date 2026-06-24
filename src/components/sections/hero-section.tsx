import { motion, MotionConfig } from "motion/react";
import { ChevronDown } from "lucide-react";
import { GlassLink } from "@/components/ui/glass-link";

/**
 * @ployComponent
 * @ployComponentId hero-section
 * @ployComponentType section
 * @ployComponentPattern hero
 * @ployComponentStatus stable
 * @ployComponentDescription Cinematic full-height hero for Nightowl AI. Deep-black canvas with the rendered intelligence-artifact image (matte monolith over a night city) anchored to the lower ~64% of the hero and faded into black at its top edge, leaving a dark upper zone so the headline + Request Access CTA sit entirely above the monolith (room for a future transparent chat box over the owl eyes). The backdrop is animated (motion/react, wrapped in MotionConfig reducedMotion="never" so the ambient loop always plays): a slow Ken Burns drift/zoom on the image, a pulsing neon-magenta glow radiating from the monolith slit, and a slow drifting light/fog layer — a lightweight motion-background alternative to a video loop. Centered silver Cormorant serif headline, a mono tagline, and a mono Reg D / Reg S fundraising note. The centered outlined Request Access CTA carries a slow neon-magenta (#FC0199) attention pulse (.ploy-cta-pulse, respects prefers-reduced-motion). Single neon-magenta signal accent.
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
      className="relative w-full min-h-screen flex flex-col items-center justify-start overflow-hidden bg-black"
    >
      {/* Cinematic artifact backdrop — animated motion background.
         reducedMotion="never" so the ambient loop always plays (the OS
         "reduce motion" setting otherwise strips the transform animations). */}
      <MotionConfig reducedMotion="never">
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-black">
          {/* Artifact anchored to the lower portion of the hero. The top ~36%
             stays black-ish so the headline + Request Access CTA sit above the
             monolith (and a future transparent chat box can overlay the owl eyes). */}
          <div className="absolute inset-x-0 bottom-0 h-[64%]">
            {/* Slow Ken Burns drift/zoom on the still */}
            <motion.img
              src={HERO_IMAGE}
              alt="Nightowl intelligence artifact over a night city skyline"
              className="w-full h-full object-cover object-bottom opacity-90 will-change-transform"
              initial={{ scale: 1.055, x: 0, y: 0 }}
              animate={{ scale: [1.055, 1.185, 1.055], x: [0, -27, 0], y: [0, 16, 0] }}
              transition={{ duration: 23, repeat: Infinity, ease: "easeInOut" }}
            />
            {/* Pulsing magenta glow radiating from the monolith slit / owl eyes */}
            <motion.div
              aria-hidden
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(40% 46% at 50% 40%, rgba(252,1,153,0.65), rgba(252,1,153,0.18) 45%, transparent 72%)",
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
                  "radial-gradient(55% 60% at 30% 55%, rgba(255,255,255,0.14), transparent 60%)",
              }}
              initial={{ x: "-14%" }}
              animate={{ x: ["-14%", "16%", "-14%"] }}
              transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
            />
            {/* Drifting light/fog — layer 2 (denser, opposite drift) */}
            <motion.div
              aria-hidden
              className="absolute -inset-x-1/2 inset-y-0"
              style={{
                background:
                  "radial-gradient(48% 65% at 70% 45%, rgba(255,255,255,0.10), transparent 58%)",
              }}
              initial={{ x: "12%" }}
              animate={{ x: ["12%", "-16%", "12%"] }}
              transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
            />
            {/* Fade the top edge of the artifact into the black zone above */}
            <div className="absolute inset-0 bg-gradient-to-b from-black via-black/25 to-transparent" />
          </div>
          {/* Bottom anchor vignette so the city base melts into black */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        </div>
      </MotionConfig>

      {/* Headline block, upper third */}
      <div className="relative z-10 w-full max-w-4xl px-6 pt-36 md:pt-40 flex flex-col items-center text-center gap-7">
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

      {/* Fundraising note + scroll cue, bottom */}
      <div className="absolute z-10 bottom-7 inset-x-0 flex flex-col items-center gap-4">
        <span className="font-mono text-[0.78rem] uppercase tracking-[0.28em] text-ploy-neutral-inverse-400">
          {fundraisingNote}
        </span>
        <motion.a
          href="#platform"
          aria-label="Scroll to explore"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-ploy-neutral-inverse-300 hover:text-ploy-accent-primary transition-colors duration-300"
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
