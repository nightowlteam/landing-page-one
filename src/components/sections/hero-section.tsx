import { useState, useEffect, type MouseEvent } from "react";
import { motion } from "motion/react";
import { ChevronDown, Plus, Info, X } from "lucide-react";
import { GlassLink } from "@/components/ui/glass-link";
import NightowlHireCarousel from "./nightowl-hire-carousel";
// NightowlAiWordmark (inline SVG) kept for swap-back; prompt box currently uses the PNG below.
// import NightowlAiWordmark from "../svgs/nightowl-ai-wordmark";

/** A single bouncing scroll cue (down chevron). */
function ScrollArrow({ muted }: { muted?: boolean }) {
  return (
    <motion.a
      href="#platform"
      aria-label="Scroll to explore"
      aria-hidden={muted}
      tabIndex={muted ? -1 : undefined}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.8, duration: 0.6 }}
      className="pointer-events-auto text-ploy-neutral-inverse-300 transition-colors duration-300 hover:text-ploy-accent-primary"
    >
      <motion.span
        className="block"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown className="h-6 w-6" strokeWidth={1.25} />
      </motion.span>
    </motion.a>
  );
}

/** Slow drifting magenta glow that lives inside the Hatch button so it feels alive
 *  and invites a click. Sits behind the label; purely decorative. */
function AliveGlow() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[320%] w-[220%] -translate-x-1/2 -translate-y-1/2"
    >
      <motion.span
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(50% 60% at 50% 50%, color-mix(in oklch, var(--ploy-accent-primary) 60%, transparent) 0%, transparent 70%)",
          filter: "blur(9px)",
        }}
        animate={{ x: ["-16%", "16%", "-16%"], opacity: [0.32, 0.68, 0.32] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
      />
    </span>
  );
}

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
      className="relative isolate w-full min-h-[100dvh] overflow-hidden bg-black pt-16"
    >
      {/* Proportional bands between the fixed h-16 navbar and the fold bottom: the
          prompt box (middle) takes exactly its own height and is centered on screen,
          while the headline (top) and Parliament (bottom) each center inside an equal
          flexible band above/below it. The middle can grow taller than a strict third
          on short laptops, so nothing ever overlaps as the viewport height changes. */}
      <div className="relative z-20 flex w-full flex-col gap-8 py-8 lg:grid lg:h-[calc(100dvh-4rem)] lg:gap-0 lg:py-0 lg:grid-rows-[minmax(0,0.7fr)_auto_minmax(0,1.3fr)]">
        {/* Top third — headline centered between nav and prompt box, then nudged
            up ~10% via padding-bottom to optically compensate for the prompt-box
            glow bleeding up from below (it reads low even when mathematically centered). */}
        <div className="flex items-center justify-center px-6">
         <div className="-translate-y-[clamp(0.35rem,1.2vh,0.9rem)]">
          <h1 className="font-heading font-normal leading-[1.12] tracking-tight text-center text-[clamp(1.8rem,4.2vw,2.5rem)]">
            <span className="block text-ploy-neutral-inverse-400">{headlineLead}</span>
            <span className="block mt-1 text-ploy-neutral-inverse-50">{headlineTail}</span>
          </h1>
         </div>
        </div>

        {/* Middle third — Hatch prompt box centered on screen */}
        <div className="flex items-center justify-center px-2 sm:px-6">
          <HatchChatbox />
        </div>

        {/* Bottom third — Parliament marketplace centered */}
        <div className="flex flex-col justify-center">
          <div className="h-[clamp(0rem,2vh,2rem)] shrink-0" />
           <div className="w-full max-w-5xl px-4 mx-auto">
             <NightowlHireCarousel />
           </div>
          </div>
        </div>  


      {/* Two symmetric bouncing scroll cues pinned to the bottom of the fold. The
          integration logos that used to sit beside them now live in the carousel
          controls row (flanking the Hire button); the fixed-width spacers below
          preserve each arrow's original position so the chevrons don't shift.
          Hidden below lg. */}
<div className="pointer-events-none absolute inset-x-0 bottom-8 z-30 hidden lg:block">
  <div className="absolute left-[35%] -translate-x-1/2 pointer-events-auto">
    <ScrollArrow />
  </div>

  <div className="absolute left-[65%] -translate-x-1/2 pointer-events-auto">
    <ScrollArrow muted />
  </div>
</div>
    </section>
  );
}

// Each provider renders as a dropdown of its latest top-5 models.
const MODEL_PROVIDERS: { label: string; models: string[] }[] = [
  {
    label: "Open Source",
    models: [
      "GLM-4.6",
      "GLM-4.5",
      "GLM-4.5 Air",
      "Llama 4",
      "Llama 3.3",
      "DeepSeek V3",
      "DeepSeek R1",
      "Qwen 3",
      "Qwen 2.5",
      "Mistral Large 2",
      "Mixtral 8x22B",
      "Gemma 3",
      "Kimi K2",
      "Command R+",
      "Phi-4",
    ],
  },
  {
    label: "Claude",
    models: [
      "Claude Opus 4.1",
      "Claude Sonnet 4.5",
      "Claude Haiku 4.5",
      "Claude Opus 4",
      "Claude Sonnet 4",
    ],
  },
  {
    label: "ChatGPT",
    models: ["GPT-5", "GPT-5 mini", "GPT-4.1", "o3", "o4-mini"],
  },
  {
    label: "Gemini",
    models: [
      "Gemini 2.5 Pro",
      "Gemini 2.5 Flash",
      "Gemini 2.5 Flash-Lite",
      "Gemini 2.0 Pro",
      "Gemini 2.0 Flash",
    ],
  },
  {
    label: "Grok",
    models: ["Grok 4", "Grok 4 Heavy", "Grok 3", "Grok 3 mini", "Grok 2"],
  },
];

const HATCH_TABS = ["Nightowl", "Owl AI", "Website", "Mobile App", "Presentation"];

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
/** Cursor-following sheen: writes --mx/--my so a radial magenta glow can track the pointer,
 *  matching the GlassLink hover overlay on the Hatch button. */
function trackSheen(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
}

/** Decorative cursor-following magenta sheen overlay, same recipe as GlassLink. */
function Sheen({ size = 90 }: { size?: number }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      style={{
        background: `radial-gradient(${size}px circle at var(--mx, 50%) var(--my, 50%), color-mix(in oklch, var(--ploy-accent-primary) 38%, transparent), transparent 62%)`,
      }}
    />
  );
}

function HatchChatbox() {
  const [value, setValue] = useState("");
  const [activeModel, setActiveModel] = useState("OWL OPTIMIZED");
  const [activeTab, setActiveTab] = useState("Nightowl");
  const [infoOpen, setInfoOpen] = useState(false);
  const typed = useTypewriter(TYPE_WORDS);
  const BUILD_TABS = ["Website", "Mobile App", "Presentation"];
  const isBuild = BUILD_TABS.includes(activeTab);
  const isOwl = activeTab === "Owl AI";
  const leadText = isBuild ? "Build with" : isOwl ? "Chat with" : "Hatch your";
  const trailText = null;
  const wordmarkSrc = isOwl || isBuild ? "/owl-wordmark.svg" : "/nightowl-wordmark.png";
  const wordmarkAlt = isOwl || isBuild ? "OWL AI" : "Nightowl";
  const promptPlaceholder = isBuild
    ? "COMING SOON"
    : isOwl
    ? "Ask Owl AI for anything including images, videos, 3D models, and more."
    : typed;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (isBuild) return;
        setValue("");
      }}
      className="relative z-30 mx-auto w-[calc(100%-0.25rem)] min-w-0 max-w-[50rem] rounded-2xl pb-1 shadow-[0_0_20px_0_rgba(255,255,255,0.12),0_0_10px_0_rgba(255,255,255,0.10)] sm:w-[calc(100%-3rem)] sm:pb-[clamp(0.25rem,0.8vh,0.75rem)] sm:shadow-[0_0_55px_0_rgba(255,255,255,0.26),0_0_28px_0_rgba(255,255,255,0.19),inset_0_0_40px_-26px_rgba(255,255,255,0.2)]"
      style={{
        background:
          "color-mix(in srgb, color-mix(in oklch, var(--ploy-accent-primary) 60%, black) 15%, transparent)",
      }}
    >
      {/* Magenta glow that originates behind the "Nightowl" wordmark and BLEEDS DOWN
          into the inner prompt box. mix-blend-screen lets it lighten the near-opaque
          black inner box so the glow reads through it instead of being hidden behind.
          pointer-events-none + screen blend keeps the light prompt text readable. */}
      <span
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[clamp(4.5rem,9vh,6.5rem)] z-[25] h-[clamp(7.2rem,17.6vh,14.4rem)] w-[clamp(14.4rem,44vw,25.6rem)] max-w-[92%] -translate-x-1/2 mix-blend-screen"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 30%, color-mix(in oklch, var(--ploy-accent-primary) 22%, transparent) 0%, color-mix(in oklch, var(--ploy-accent-primary) 9%, transparent) 34%, transparent 72%)",
          filter: "blur(22px)",
        }}
      />

      {/* Uniform bg-black/45 across the entire panel. The inner prompt box adds no
          fill of its own, so its white outline simply frames the same dark surface. */}
      <div className="flex justify-center px-5 pt-[clamp(0.5rem,1.5vh,1.42rem)] pb-[clamp(0.25rem,1.2vh,0.81rem)]">
        <div className="inline-flex flex-wrap items-baseline justify-center gap-x-1 gap-y-2">
          <span className="font-heading text-[clamp(1.55rem,3.8vw,2.2rem)] leading-[1.12] tracking-tight text-ploy-neutral-inverse-50">
            {leadText}
          </span>
          {/* Height = cap-height of the Satoshi "H" in "Hatch" (~0.7 of the heading
              font-size), tied to the same responsive clamp so it tracks the text. */}
          {/* Real magenta paint-brush stroke (transparent PNG) sits behind the
              wordmark — no tilt, no CSS gradient fake. */}
          <span className="group relative inline-flex items-center px-2 py-1">
            <img
              src="/nightowl-paint-stroke.png"
              alt=""
              aria-hidden
              className="pointer-events-none absolute left-[46%] top-1/2 -z-10 w-[132%] max-w-none -translate-x-1/2 -translate-y-1/2 -scale-x-100 select-none opacity-40 brightness-50 transition-[opacity,filter] duration-500 ease-out group-hover:opacity-100 group-hover:brightness-100"
            />
            <img
              src={wordmarkSrc}
              alt={wordmarkAlt}
              className="relative top-[1px] h-[clamp(1.18rem,2.85vw,1.65rem)] w-auto"
            />
            {/* Touch trigger (mobile/tablet only): taps toggle the explainer popover so
                finger users know it exists and can dismiss it. Desktop keeps hover. */}
            {!isOwl && !isBuild && (
              <button
                type="button"
                onClick={() => setInfoOpen((v) => !v)}
                aria-label="What is a Nightowl?"
                aria-expanded={infoOpen}
                className="relative z-50 ml-1.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/[0.06] text-ploy-neutral-inverse-200 transition-colors hover:text-ploy-neutral-inverse-50 lg:hidden"
              >
                <Info className="h-3.5 w-3.5" />
              </button>
            )}
            {/* Glassmorphism explainer popup. Desktop: hover-revealed to the side.
                Mobile/tablet: centered below the wordmark, toggled by the info button,
                width-capped to stay on screen. pl-4 (lg) is a hover bridge. */}
            {!isOwl && !isBuild && (
            <span
              role="tooltip"
              className={`absolute left-1/2 top-full z-50 mt-3 w-[min(18rem,76vw)] -translate-x-1/2 transition-all duration-300 ease-out lg:left-full lg:top-1/2 lg:mt-0 lg:w-[min(23rem,84vw)] lg:-translate-y-1/2 lg:translate-x-2 lg:scale-95 lg:pl-4 lg:opacity-0 lg:pointer-events-none lg:group-hover:pointer-events-auto lg:group-hover:translate-x-0 lg:group-hover:scale-100 lg:group-hover:opacity-100 ${
                infoOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <span className="relative block rounded-2xl border border-white/15 bg-black/95 p-4 pr-10 text-left shadow-[0_8px_40px_-8px_rgba(0,0,0,0.7),inset_0_1px_0_0_rgba(255,255,255,0.12)] backdrop-blur-2xl lg:bg-white/[0.07] lg:pr-4">
                <button
                  type="button"
                  onClick={() => setInfoOpen(false)}
                  aria-label="Close"
                  className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-full text-ploy-neutral-inverse-300 transition-colors hover:text-ploy-neutral-inverse-50 lg:hidden"
                >
                  <X className="h-4 w-4" />
                </button>
                <span className="block font-body text-[0.82rem] font-normal normal-case leading-relaxed tracking-normal text-ploy-neutral-inverse-200">
                  <span className="font-semibold text-ploy-neutral-inverse-50">Nightowls</span>{" "}
                  are AI agents that get complex work done for you in the real world. Wise agents with persistent memory that spend wisely. They can work together in teams you build called Organizations. Build or hire your Nightowls below.
                  They&rsquo;ll keep running on the heartbeat you set.
                </span>
              </span>
            </span>
            )}
          </span>
          {trailText && (
            <span className="font-heading text-[clamp(1.05rem,2.6vw,1.75rem)] leading-[1.12] tracking-tight text-ploy-neutral-inverse-50">
              {trailText}
            </span>
          )}
        </div>
      </div>

      {/* Sub-copy inside the magenta box, on its own row with a blank return above
          and below, below the "Hatch your Nightowl" header. */}
      <div className="mx-auto px-6 pb-[clamp(0.3rem,1.1vh,1.2rem)] pt-[clamp(0.3rem,1vh,1.3rem)] text-center font-heading font-normal leading-[1.35] tracking-tight text-[clamp(0.95rem,4vw,1.2rem)] whitespace-nowrap text-ploy-neutral-inverse-300 space-y-1 lg:text-[clamp(0.75rem,1.85vw,1.25rem)]">
        <p>AI agents you <strong className="font-bold text-ploy-neutral-inverse-50">own</strong>.</p>
        <p>Organizations you <strong className="font-bold text-ploy-neutral-inverse-50">build</strong>.</p>
        <p>Tokens you <strong className="font-bold text-ploy-neutral-inverse-50">keep</strong>.</p>
      </div>
      {/* Inner prompt box with connected file-folder tabs riding on top */}
      <div className="px-1 pb-0 pt-[clamp(0.25rem,0.8vh,0.7rem)] sm:px-[17px] sm:py-[clamp(0.25rem,0.8vh,0.7rem)]">
        {/* Glassmorphism file tabs — active tab shares the box fill and drops its
            bottom border (with a 1px overlap) so it reads as one continuous surface. */}
        <div className="hidden w-full items-end gap-3 overflow-x-auto lg:flex [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {HATCH_TABS.map((tab) => {
            const active = tab === activeTab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`relative shrink-0 md:flex-1 rounded-t-lg border px-2 py-1.5 text-center font-heading text-[clamp(0.575rem,0.95vw,0.875rem)] whitespace-nowrap backdrop-blur-md shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16)] transition-colors duration-150 ease-out ${
                  active
                    ? "z-10 -mb-0.5 border-b-0 border-white/[0.14] bg-black/90 font-medium text-ploy-neutral-inverse-50"
                    : "-mb-px border-white/[0.10] bg-black/75 text-ploy-neutral-inverse-400 hover:bg-black/85 hover:text-ploy-neutral-inverse-100"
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
        {/* Mobile tab row: Nightowl, Owl AI, and a single "App" dropdown that
            collapses Website / Mobile App / Presentation. Tabs flex to share width. */}
        <div className="flex w-full items-end gap-1.5 lg:hidden">
          {["Nightowl", "Owl AI"].map((tab) => {
            const active = tab === activeTab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`relative flex-1 rounded-t-lg border px-2 py-2 text-center font-heading text-[clamp(0.95rem,4vw,1.2rem)] whitespace-nowrap backdrop-blur-md shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16)] transition-colors duration-150 ease-out ${
                  active
                    ? "z-10 -mb-0.5 border-b-0 border-white/[0.14] bg-black/90 font-medium text-ploy-neutral-inverse-50"
                    : "-mb-px border-white/[0.10] bg-black/75 text-ploy-neutral-inverse-400"
                }`}
              >
                {tab}
              </button>
            );
          })}
          {(() => {
            const active = BUILD_TABS.includes(activeTab);
            return (
              <div
                className={`relative flex-1 rounded-t-lg border text-center font-heading text-[clamp(0.95rem,4vw,1.2rem)] backdrop-blur-md shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16)] transition-colors duration-150 ease-out ${
                  active
                    ? "z-10 -mb-0.5 border-b-0 border-white/[0.14] bg-black/90 font-medium text-ploy-neutral-inverse-50"
                    : "-mb-px border-white/[0.10] bg-black/75 text-ploy-neutral-inverse-400"
                }`}
              >
                <select
                  value={active ? activeTab : ""}
                  onChange={(e) => setActiveTab(e.target.value)}
                  aria-label="Choose an app type to build"
                  className="w-full appearance-none rounded-t-lg bg-transparent px-1 py-2 pr-4 text-center font-heading text-[clamp(0.95rem,4vw,1.2rem)] text-inherit focus:outline-none"
                >
                  <option value="" disabled>
                    App
                  </option>
                  {BUILD_TABS.map((t) => (
                    <option key={t} value={t} className="bg-black text-white">
                      {t}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-1.5 top-1/2 h-3 w-3 -translate-y-1/2 text-ploy-neutral-inverse-400" />
              </div>
            );
          })()}
        </div>
        <div className="relative rounded-xl rounded-tl-none rounded-tr-none border border-t-transparent border-white/[0.14] bg-black/90 px-2.5 py-[clamp(0.5rem,1.8vh,1.5rem)] backdrop-blur-md sm:px-4">
          {/* Microphone — top-right of the typing area, above the Hatch button */}
          <button
            type="button"
            aria-label="Dictate with your microphone"
            className="absolute right-3 top-5 z-30 flex h-8 w-8 items-center justify-center rounded-lg text-ploy-neutral-inverse-300 transition-colors hover:text-ploy-accent-primary"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.4}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-[1.15rem] w-[1.15rem]"
              aria-hidden
            >
              <rect x="9" y="2" width="6" height="11" rx="3" />
              <path d="M5 10.5v1a7 7 0 0 0 14 0v-1" />
              <line x1="12" y1="18.5" x2="12" y2="21.5" />
              <line x1="8.5" y1="21.5" x2="15.5" y2="21.5" />
            </svg>
          </button>
          {/* Placeholder is rendered as an overlay (not the native attribute) so a
              blinking text caret can trail it, cueing people to start typing. It's
              hidden the moment the field has a value. */}
          <div className="relative">
            <textarea
              rows={2}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              aria-label="Describe what you want your Nightowl AI agent to do"
              className="relative z-10 min-h-[7.5rem] w-full resize-none bg-transparent pr-9 font-heading text-[1.2rem] leading-relaxed text-ploy-neutral-inverse-50 focus:outline-none sm:min-h-0 lg:text-[clamp(0.625rem,1vw,0.925rem)]"
            />
            {value === "" && (
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 z-0 pr-9 font-heading text-[1.2rem] leading-relaxed text-ploy-neutral-inverse-400 lg:text-[clamp(0.625rem,1vw,0.925rem)]"
              >
                {promptPlaceholder}
                {!isBuild && (
                  <span className="ploy-caret-blink ml-[1px] inline-block h-[1em] w-[2px] translate-y-[0.12em] bg-ploy-neutral-inverse-200" />
                )}
              </div>
            )}
          </div>
          {/* In-box action row: "+" left, model selectors center, submit right —
              same layout on every tab. */}
          <div className="mt-[clamp(0.5rem,1.5vh,0.75rem)] flex items-center gap-2">
            <button
              type="button"
              aria-label="Add attachment"
              onMouseMove={trackSheen}
              className="group relative isolate flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/[0.14] bg-white/[0.04] text-ploy-neutral-inverse-300 transition-colors hover:bg-white/[0.08] hover:text-ploy-neutral-inverse-50 lg:h-9 lg:w-9"
            >
              <Sheen size={70} />
              <Plus className="relative z-10 h-4 w-4" strokeWidth={1.75} />
            </button>

            {/* Mobile: one dropdown styled as the "Owl AI Optimized" button, listing
                every model (grouped by provider) in a single list. */}
            <div
              onMouseMove={trackSheen}
              className="group relative isolate flex shrink-0 overflow-hidden rounded-md lg:hidden"
            >
              <Sheen size={90} />
              <select
                value={activeModel}
                onChange={(e) => setActiveModel(e.target.value)}
                aria-label="Select a model"
                className="relative z-10 h-8 w-auto appearance-none rounded-md border border-[#AB2772] bg-white/[0.05] pl-1.5 pr-5 font-body text-[0.68rem] font-bold text-ploy-neutral-inverse-300 backdrop-blur-md focus:outline-none"
              >
                <option value="OWL OPTIMIZED" className="bg-black text-white">
                  Owl AI Optimized
                </option>
                {MODEL_PROVIDERS.map((provider) => (
                  <optgroup key={provider.label} label={provider.label}>
                    {provider.models.map((model) => (
                      <option key={model} value={model} className="bg-black text-white">
                        {model}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-1.5 top-1/2 z-10 h-3.5 w-3.5 -translate-y-1/2 text-ploy-neutral-inverse-400" />
            </div>

            {/* Desktop: per-provider selectors — scroll/wrap if space is tight */}
            <div className="hidden min-w-0 flex-1 flex-wrap items-center gap-1 lg:flex">
              {/* OWL AI OPTIMIZED — styled toggle button */}
              <button
                type="button"
                onClick={() => setActiveModel("OWL OPTIMIZED")}
                onMouseMove={trackSheen}
                className={`group relative isolate h-9 shrink-0 overflow-hidden rounded-md border px-1.5 font-body text-[0.68rem] whitespace-nowrap transition-colors ${
                  activeModel === "OWL OPTIMIZED"
                    ? "border-[#AB2772] bg-white/[0.05] font-bold text-ploy-neutral-inverse-300"
                    : "border-white/[0.14] bg-white/[0.04] text-ploy-neutral-inverse-300 hover:border-white/25 hover:text-ploy-neutral-inverse-50"
                }`}
              >
                <Sheen size={90} />
                <span className="relative z-10">Owl AI Optimized</span>
              </button>
              {/* One dropdown per provider, each listing its latest top-5 models */}
              {MODEL_PROVIDERS.map((provider) => {
                const active = provider.models.includes(activeModel);
                return (
                  <div
                    key={provider.label}
                    onMouseMove={trackSheen}
                    className="group relative isolate shrink-0 overflow-hidden rounded-md"
                  >
                    <Sheen size={90} />
                    <select
                      value={active ? activeModel : ""}
                      onChange={(e) => setActiveModel(e.target.value)}
                      aria-label={`Select a ${provider.label} model`}
                      style={{
                        // Size each dropdown to its shown text (label, or the
                        // selected model) instead of its widest option, so the
                        // arrow sits snug like ChatGPT's and all fit on one row.
                        width: `calc(${(active ? activeModel : provider.label).length}ch + 1.5rem)`,
                      }}
                      className={`relative z-10 h-9 appearance-none rounded-md border pl-1.5 pr-4 font-body text-[0.68rem] backdrop-blur-md focus:outline-none ${
                        active
                          ? "border-[#AB2772] bg-white/[0.05] font-bold text-ploy-neutral-inverse-300"
                          : "border-white/[0.14] bg-white/[0.04] text-ploy-neutral-inverse-300 hover:border-white/25 hover:text-ploy-neutral-inverse-50"
                      }`}
                    >
                      <option value="" disabled>
                        {provider.label}
                      </option>
                      {provider.models.map((model) => (
                        <option key={model} value={model} className="bg-black text-white">
                          {model}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-1 top-1/2 z-10 h-3 w-3 -translate-y-1/2 text-ploy-neutral-inverse-400" />
                  </div>
                );
              })}
            </div>

            <GlassLink
              as="button"
              type="submit"
              surface={!isBuild}
              sheenSize={isBuild ? 90 : 110}
              aria-disabled={isBuild}
              className={`ml-auto flex h-9 shrink-0 items-center justify-center whitespace-nowrap rounded-lg font-mono font-bold text-[clamp(0.95rem,4vw,1.2rem)] uppercase tracking-[0.16em] transition-colors lg:ml-0 lg:text-[clamp(0.7rem,1.15vw,1.05rem)] ${
                isBuild
                  ? "cursor-not-allowed px-5 bg-white/[0.07] text-ploy-neutral-inverse-500"
                  : `${isOwl ? "w-9 px-0" : "px-4"} border-[1.2px] border-ploy-accent-primary !bg-[#210E1C] text-white transition-[color,background-color,border-color,box-shadow] duration-300 hover:border-ploy-accent-primary hover:shadow-[0_0_5px_#FC0199,0_0_16px_#FC0199]`
              }`}
            >
              {!isBuild && <AliveGlow />}
              <span className="relative z-10 inline-flex items-center justify-center">
                {isOwl ? (
                  <img src="/owl-ai-logo.svg" alt="Owl AI" className="h-6 w-6" />
                ) : (
                  <span className="pl-[0.12em]">{isBuild ? "Build" : "Hatch"}</span>
                )}
              </span>
            </GlassLink>
          </div>
        </div>
      </div>

    </form>

  );
}
