import { motion, MotionConfig } from "motion/react";
import { ChevronDown } from "lucide-react";
import { GlassLink } from "@/components/ui/glass-link";

/**
 * @ployComponent
 * @ployComponentId hero-section
 * @ployComponentType section
 * @ployComponentPattern hero
 * @ployComponentStatus stable
 * @ployComponentDescription Cinematic full-height hero for Nightowl AI. Deep-black canvas: the headline, tagline, Request Access CTA, and Reg D / Reg S note sit in a dark top zone, then the intelligence-artifact image (matte owl monolith over a night city) is displayed full-width just below the CTA in an aspect-[3/1.4] frame with object-bottom so the empty upper sky is cropped and the monolith top sits ~1in below the button, while the city/podium rolls past the fold. The cropped top edge fades into the black zone above; a scroll cue is anchored to the bottom of the first viewport. The backdrop is animated (motion/react, wrapped in MotionConfig reducedMotion="never" so the ambient loop always plays): a slow Ken Burns drift/zoom on the image, a pulsing neon-magenta glow radiating from the monolith slit, and a slow drifting light/fog layer — a lightweight motion-background alternative to a video loop. Centered silver Cormorant serif headline, a mono tagline, and a mono Reg D / Reg S fundraising note. The centered outlined Request Access CTA carries a slow neon-magenta (#FC0199) attention pulse (.ploy-cta-pulse, respects prefers-reduced-motion). Single neon-magenta signal accent.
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
      className="relative w-full min-h-screen flex flex-col items-center overflow-hidden bg-black"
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

        <span className="mt-1 font-mono text-[0.78rem] uppercase tracking-[0.28em] text-ploy-neutral-inverse-400">
          {fundraisingNote}
        </span>
      </div>

      {/* Artifact image below the CTA. The empty upper sky is cropped (object-bottom)
         so the monolith top sits just below the button; the city/podium still rolls
         past the fold. reducedMotion="never" so the ambient loop always plays. */}
      <MotionConfig reducedMotion="never">
        <div className="relative z-0 w-full mt-5 aspect-[3/1.4] overflow-hidden">
          {/* Slow Ken Burns drift/zoom on the still */}
          <motion.img
            src={HERO_IMAGE}
            alt="Nightowl intelligence artifact over a night city skyline"
            className="absolute inset-0 w-full h-full object-cover object-bottom opacity-90 will-change-transform"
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
                "radial-gradient(18% 34% at 50% 44%, rgba(252,1,153,0.7), rgba(252,1,153,0.16) 45%, transparent 70%)",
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
                "radial-gradient(45% 60% at 30% 58%, rgba(255,255,255,0.12), transparent 60%)",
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
                "radial-gradient(40% 60% at 70% 48%, rgba(255,255,255,0.09), transparent 58%)",
            }}
            initial={{ x: "12%" }}
            animate={{ x: ["12%", "-14%", "12%"] }}
            transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Soft blend of the cropped top edge into the black zone above */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black via-black/40 to-transparent" />
        </div>
      </MotionConfig>

      {/* Scroll cue anchored to the bottom of the first viewport */}
      <div className="pointer-events-none absolute top-0 inset-x-0 h-screen z-20 flex items-end justify-center pb-7">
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
