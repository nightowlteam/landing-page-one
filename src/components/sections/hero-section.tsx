import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ChevronDown, Plus } from "lucide-react";
import { GlassLink } from "@/components/ui/glass-link";
import NightowlHireCarousel from "./nightowl-hire-carousel";
// NightowlAiWordmark (inline SVG) kept for swap-back; prompt box currently uses the PNG below.
// import NightowlAiWordmark from "../svgs/nightowl-ai-wordmark";

/**
 * @ployComponent
 * @ployComponentId hero-section
 * @ployComponentType section
 * @ployComponentPattern hero
 * @ployComponentStatus stable
 * @ployComponentDescription Cinematic hero for Nightowl AI. Deep-black canvas: the headline, a visual-only "Hatch Your Nightowl" AI chatbox (typeable, not wired to a backend), and Reg D / Reg S note sit in a dark top zone, then the FULL original intelligence-artifact image (matte owl monolith over a night city) is shown full-width below the CTA. The image is pulled up behind the header (-mt) so the monolith keeps its position while the whole original sky is revealed, with a tall fade from the very top of the image into the black header zone; the city/podium rolls past the fold and a scroll cue anchors to the bottom of the first viewport. Backdrop is animated (motion/react, MotionConfig reducedMotion="never" so the ambient loop always plays): slow Ken Burns drift/zoom, a calm neon-magenta (#FC0199) glow pulsing at the monolith slit (0.4 peak / 4s), and two drifting fog layers. The CTA carries a matching slow magenta halo pulse (.ploy-cta-pulse). Single neon-magenta signal accent.
 */
interface HeroSectionProps {
  headlineLead?: string;
  headlineTail?: string;
  tagline?: string;
  ctaLabel?: string;
  ctaHref?: string;
  fundraisingNote?: string;
}

export default function HeroSection({
  headlineLead = "You go to sleep.",
  headlineTail = "We go to work.",
  tagline = "Agent Creation. Tokenized Intelligence.",
  ctaLabel = "Request Access",
  ctaHref = "#mission",
  fundraisingNote = "Parliament Marketplace",
}: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative isolate w-full min-h-screen flex flex-col items-center overflow-hidden bg-black"
    >
      {/* Headline block in the dark top zone */}
      <div className="relative z-20 w-full max-w-6xl px-6 pt-[6.75rem] md:pt-[7.25rem] pb-2 flex flex-row items-stretch justify-center gap-6 md:gap-10 text-left">
        {/* Left column */}
        <h1 className="font-heading font-normal leading-[1.12] tracking-tight text-[clamp(1.4rem,3.6vw,2.5rem)]">
          <span className="block text-ploy-neutral-inverse-400">{headlineLead}</span>
          <span className="block mt-1 text-ploy-neutral-inverse-50">{headlineTail}</span>
        </h1>
        {/* Vertical divider */}
        <span aria-hidden className="w-[3px] self-stretch bg-white/25" />
        {/* Right column */}
        <p className="font-heading font-normal leading-[1.12] tracking-tight text-[clamp(1.4rem,3.6vw,2.5rem)]">
          <span className="block text-ploy-neutral-inverse-400">Introducing Nightowls.</span>
          <span className="block mt-1 text-ploy-neutral-inverse-50">A new class of AI Agents.</span>
        </p>
      </div>
      {/* Prompt box — normal flow now that the backdrop is hidden. */}
      <HatchChatbox />

      {/* Hire-a-Nightowl carousel */}
      <div className="relative z-20 mt-4 w-full max-w-5xl px-4">
        <NightowlHireCarousel />
      </div>

      {/* Marketplace note + scroll cue, pushed toward the bottom of the first screen. */}
      <div className="relative z-20 mt-3 flex flex-col items-center gap-2 pb-[2vh]">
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

const HATCH_MODELS = ["Claude", "ChatGPT", "Midjourney", "Perplexity", "Gemini"];

const OPEN_SOURCE_MODELS = [
  "Llama 3",
  "Mistral",
  "Mixtral 8x7B",
  "DeepSeek",
  "Qwen 2",
];

const HATCH_TABS = ["Nightowl", "OWL AI", "Website", "Web App", "Mobile App", "Presentation"];

const TYPE_WORDS = [
  "I need an automated email and phone response agent",
  "I need a financial analyst",
  "Hatch me a trip planner agent",
  "Can you make me a customer support Nightowl?",
];

/** Typewriter that types and deletes each word in sequence, looping forever. */
function useTypewriter(words: string[]) {
  const [text, setText] = useState("");
  useEffect(() => {
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timeout: ReturnType<typeof setTimeout>;
    const tick = () => {
      const word = words[wordIndex];
      if (!deleting) {
        charIndex++;
        setText(word.slice(0, charIndex));
        if (charIndex === word.length) {
          deleting = true;
          timeout = setTimeout(tick, 1500);
          return;
        }
      } else {
        charIndex--;
        setText(word.slice(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
        }
      }
      timeout = setTimeout(tick, deleting ? 55 : 110);
    };
    timeout = setTimeout(tick, 500);
    return () => clearTimeout(timeout);
  }, [words]);
  return text;
}

/**
 * Visual-only AI chatbox for the hero. Typeable but not wired to any backend —
 * submitting clears the field; model pills and action buttons are decorative.
 * Glassmorphism panel matching the site's accent system, floated lower over the monument.
 */
function HatchChatbox() {
  const [value, setValue] = useState("");
  const [activeModel, setActiveModel] = useState("OWL OPTIMIZED");
  const [activeTab, setActiveTab] = useState("Nightowl");
  const typed = useTypewriter(TYPE_WORDS);
  const BUILD_TABS = ["Website", "Web App", "Mobile App", "Presentation"];
  const isBuild = BUILD_TABS.includes(activeTab);
  const isOwl = activeTab === "OWL AI";
  const leadText = isBuild ? `Build your ${activeTab} with` : isOwl ? "Chat with" : "Hatch your";
  const trailText = null;
  const wordmarkSrc = isOwl || isBuild ? "/owl-wordmark.svg" : "/nightowl-wordmark.png";
  const wordmarkAlt = isOwl || isBuild ? "OWL AI" : "Nightowl";
  const promptPlaceholder = isBuild
    ? "COMING SOON"
    : isOwl
    ? "Select your model below or let OWL AI optimize for you. Ask anything you would ask AI to do including creating images, videos, 3D models, research reports, and more."
    : `How can your Nightowl AI agent work for you? ${typed}`;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (isBuild) return;
        setValue("");
      }}
      className="relative z-30 mx-auto mt-4 w-[calc(100%-3rem)] max-w-4xl rounded-2xl border-[2px] border-transparent bg-black/45"
    >
      {/* Uniform bg-black/45 across the entire panel. The inner prompt box adds no
          fill of its own, so its white outline simply frames the same dark surface. */}
      <div className="flex justify-center px-5 pt-5 pb-4">
        <div className="inline-flex flex-wrap items-baseline justify-center gap-x-1 gap-y-2">
          <span className="font-heading text-[clamp(1.8rem,4.2vw,2.5rem)] leading-[1.08] tracking-tight text-ploy-neutral-inverse-50">
            {leadText}
          </span>
          {/* Height = cap-height of the Satoshi "H" in "Hatch" (~0.7 of the heading
              font-size), tied to the same responsive clamp so it tracks the text. */}
          {/* Real magenta paint-brush stroke (transparent PNG) sits behind the
              wordmark — no tilt, no CSS gradient fake. */}
          <span className="group relative inline-flex items-center px-2 py-1.5">
            <img
              src="/nightowl-paint-stroke.png"
              alt=""
              aria-hidden
              className="pointer-events-none absolute left-[46%] top-1/2 -z-10 w-[118%] max-w-none -translate-x-1/2 -translate-y-1/2 -scale-x-100 select-none opacity-40 brightness-50 transition-[opacity,filter] duration-500 ease-out group-hover:opacity-100 group-hover:brightness-100"
            />
            <img
              src={wordmarkSrc}
              alt={wordmarkAlt}
              className="relative top-[1px] h-[clamp(1.26rem,2.94vw,1.75rem)] w-auto"
            />
            {/* Glassmorphism explainer popup, revealed on hover */}
            {/* pl-4 is a transparent hover bridge so the cursor can cross from the
                wordmark onto the card without leaving the group and closing it. */}
            <span
              role="tooltip"
              className="pointer-events-none absolute left-full top-1/2 z-50 w-[min(23rem,84vw)] -translate-y-1/2 translate-x-2 scale-95 pl-4 opacity-0 transition-all duration-300 ease-out group-hover:pointer-events-auto group-hover:translate-x-0 group-hover:scale-100 group-hover:opacity-100"
            >
              <span className="block rounded-2xl border border-white/15 bg-white/[0.07] p-4 text-left shadow-[0_8px_40px_-8px_rgba(0,0,0,0.7),inset_0_1px_0_0_rgba(255,255,255,0.12)] backdrop-blur-2xl">
                <span className="block font-body text-[0.82rem] font-normal normal-case leading-relaxed tracking-normal text-ploy-neutral-inverse-200">
                  <span className="font-semibold text-ploy-neutral-inverse-50">Nightowls</span>{" "}
                  are AI agents that get real work done for you. Wise agents that
                  spend wisely and work in teams. Build or hire within Nightowl OS.
                  They&rsquo;ll keep running on the heartbeat you set.
                </span>
              </span>
            </span>
          </span>
          {trailText && (
            <span className="font-heading text-[clamp(1.8rem,4.2vw,2.5rem)] leading-[1.08] tracking-tight text-ploy-neutral-inverse-50">
              {trailText}
            </span>
          )}
        </div>
      </div>

      {/* Inner prompt box with connected file-folder tabs riding on top */}
      <div className="px-5 py-4">
        {/* Glassmorphism file tabs — active tab shares the box fill and drops its
            bottom border (with a 1px overlap) so it reads as one continuous surface. */}
        <div className="flex w-full items-end gap-1">
          {HATCH_TABS.map((tab) => {
            const active = tab === activeTab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`relative flex-1 rounded-t-lg border px-2 py-1.5 text-center font-body text-[0.75rem] whitespace-nowrap backdrop-blur-md shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16)] transition-colors duration-150 ease-out ${
                  active
                    ? "z-10 -mb-0.5 border-b-0 border-white/[0.14] bg-white/[0.06] font-medium text-ploy-neutral-inverse-50"
                    : "-mb-px border-white/[0.10] bg-white/[0.03] text-ploy-neutral-inverse-400 hover:bg-white/[0.08] hover:text-ploy-neutral-inverse-100"
                }`}
              >
                {active && (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-x-3 top-0.5 -bottom-3 z-0 rounded-full opacity-60 blur-[9px]"
                    style={{
                      background:
                        "radial-gradient(62% 72% at 50% 45%, color-mix(in oklch, var(--ploy-accent-primary) 42%, transparent) 0%, color-mix(in oklch, var(--ploy-accent-primary) 15%, transparent) 50%, transparent 74%)",
                    }}
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>
        <div className="rounded-xl rounded-tl-none rounded-tr-none border border-t-transparent border-white/[0.14] bg-white/[0.06] p-4 backdrop-blur-md">
          <textarea
            rows={3}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={promptPlaceholder}
            aria-label="Describe what you want your Nightowl AI agent to do"
            className="w-full resize-none bg-transparent font-body text-[0.75rem] leading-relaxed text-ploy-neutral-inverse-50 placeholder:text-ploy-neutral-inverse-400 focus:outline-none"
          />
          {/* In-box action row: "+" on the left, submit button on the right — same
              spot regardless of which tab is active. */}
          <div className="mt-3 flex items-center justify-between">
            <button
              type="button"
              aria-label="Add attachment"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.14] bg-white/[0.04] text-ploy-neutral-inverse-300 transition-colors hover:bg-white/[0.08] hover:text-ploy-neutral-inverse-50"
            >
              <Plus className="h-4 w-4" strokeWidth={1.75} />
            </button>
            <GlassLink
              as="button"
              type="submit"
              surface={!isBuild}
              sheenSize={isBuild ? 90 : 110}
              aria-disabled={isBuild}
              className={`flex h-9 shrink-0 items-center justify-center whitespace-nowrap rounded-lg font-mono font-bold text-[0.78rem] uppercase tracking-[0.16em] transition-colors ${
                isBuild
                  ? "cursor-not-allowed px-5 bg-white/[0.07] text-ploy-neutral-inverse-500"
                  : isOwl
                    ? "w-9 px-0 border border-ploy-accent-primary text-white"
                    : "px-4 border border-ploy-accent-primary text-white"
              }`}
            >
              {isOwl ? (
                <img src="/owl-ai-logo.svg" alt="OWL AI" className="h-6 w-6" />
              ) : (
                <span className="pl-[0.12em]">{isBuild ? "Build" : "Hatch"}</span>
              )}
            </GlassLink>
          </div>
        </div>
      </div>


      {/* Bottom dark group: model selectors (OWL AI tab only) */}
      <div className="flex items-stretch gap-2 px-5 pb-5 pt-1">
        <div className="flex min-w-0 flex-1 flex-col gap-3">
        {activeTab === "OWL AI" && (
        <div className="flex flex-wrap items-center gap-2">
        <GlassLink
          as="button"
          type="button"
          surface
          sheenSize={90}
          onClick={() => setActiveModel("OWL OPTIMIZED")}
          className={`h-9 shrink-0 rounded-lg px-2.5 font-body text-[0.78rem] whitespace-nowrap ${
            activeModel === "OWL OPTIMIZED"
              ? "font-bold text-ploy-accent-primary"
              : "text-ploy-neutral-inverse-200 hover:text-ploy-neutral-inverse-50"
          }`}
        >
          OWL AI OPTIMIZED
        </GlassLink>
        {HATCH_MODELS.map((model) => {
          const active = model === activeModel;
          return (
            <GlassLink
              key={model}
              as="button"
              type="button"
              surface
              sheenSize={90}
              onClick={() => setActiveModel(model)}
              className={`h-9 shrink-0 rounded-lg px-2.5 font-body text-[0.78rem] whitespace-nowrap ${
                active
                  ? "font-bold text-ploy-accent-primary"
                  : "text-ploy-neutral-inverse-200 hover:text-ploy-neutral-inverse-50"
              }`}
            >
              {model}
            </GlassLink>
          );
        })}
        {/* Open-source model dropdown */}
        <div className="relative shrink-0">
          <select
            value={OPEN_SOURCE_MODELS.includes(activeModel) ? activeModel : ""}
            onChange={(e) => setActiveModel(e.target.value)}
            aria-label="Select an open-source model"
            className={`h-9 appearance-none rounded-lg pl-2.5 pr-8 font-body text-[0.78rem] ring-1 ring-inset backdrop-blur-md focus:outline-none ${
              OPEN_SOURCE_MODELS.includes(activeModel)
                ? "bg-white/[0.05] font-bold text-ploy-accent-primary ring-ploy-accent-primary/40"
                : "bg-white/[0.05] text-ploy-neutral-inverse-200 ring-white/[0.14] hover:text-ploy-neutral-inverse-50"
            }`}
          >
            <option value="" disabled>
              Open source
            </option>
            {OPEN_SOURCE_MODELS.map((model) => (
              <option key={model} value={model} className="bg-black text-white">
                {model}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ploy-neutral-inverse-400" />
        </div>
        </div>
        )}
        </div>
        <GlassLink
          as="button"
          type="submit"
          surface={!isBuild}
          sheenSize={isBuild ? 90 : 110}
          aria-disabled={isBuild}
          className={`h-9 shrink-0 self-center whitespace-nowrap rounded-lg font-mono font-bold text-[0.78rem] uppercase tracking-[0.16em] transition-colors ${
            isBuild
              ? "cursor-not-allowed px-5 bg-white/[0.07] text-ploy-neutral-inverse-500"
              : isOwl
                ? "w-9 px-0 border border-ploy-accent-primary text-white"
                : "px-4 border border-ploy-accent-primary text-white"
          }`}
        >
          {isOwl ? (
            <img src="/owl-ai-logo.svg" alt="OWL AI" className="h-6 w-6" />
          ) : (
            <span className="pl-[0.12em]">{isBuild ? "Build" : "Hatch"}</span>
          )}
        </GlassLink>
      </div>
    </form>

  );
}
