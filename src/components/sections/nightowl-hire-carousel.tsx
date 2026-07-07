import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperClass } from "swiper";
import { Autoplay, Keyboard, A11y } from "swiper/modules";
import { ChevronLeft, ChevronRight, Phone, Presentation } from "lucide-react";
import { GlassLink } from "@/components/ui/glass-link";

import "swiper/css";

// Subtle integration logos flanking the Hire controls, alluding to the tools a
// Nightowl can operate. Brand marks come from simple-icons via jsDelivr; Gamma
// and Phone have no brand mark, so they use clean lucide glyphs.
const SI = (slug: string) =>
  `https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/${slug}.svg`;

type Tool = { label: string; src?: string; Icon?: typeof Phone };

const LEFT_TOOLS: Tool[] = [
  { label: "Google", src: SI("google") },
  { label: "X", src: SI("x") },
  { label: "LinkedIn", src: SI("linkedin") },
  { label: "Slack", src: SI("slack") },
  { label: "Notion", src: SI("notion") },
];

const RIGHT_TOOLS: Tool[] = [
  { label: "Outlook", src: SI("microsoftoutlook") },
  { label: "Microsoft", src: SI("microsoftoffice") },
  { label: "Canva", src: SI("canva") },
  { label: "Gamma", Icon: Presentation },
  { label: "Phone", Icon: Phone },
];

function ToolLogo({ tool }: { tool: Tool }) {
  if (tool.src) {
    return (
      <img
        src={tool.src}
        alt={tool.label}
        title={tool.label}
        loading="lazy"
        className="h-4 w-4 select-none brightness-0 invert"
      />
    );
  }
  const Icon = tool.Icon!;
  return <Icon className="h-4 w-4 text-white" strokeWidth={1.5} aria-label={tool.label} />;
}

/**
 * @ployComponent
 * @ployComponentId nightowl-hire-carousel
 * @ployComponentType section
 * @ployComponentPattern carousel
 * @ployComponentStatus stable
 * @ployComponentDescription Above-the-fold "hire a Nightowl" coverflow carousel for the Nightowl AI hero. Uses Swiper (EffectCoverflow + Autoplay + Keyboard + A11y) to fan a set of business-dressed owl avatars (each with sunglasses + a job title) in a center-focused 3D coverflow: the active owl is large and centered, neighbours scale/recede, side slides are clickable to select, and it auto-advances (~4s, pauses on hover). Custom glass-outline prev/next arrows and a neon-green (#39FF14) HIRE button — with matching neon-green hover sheen on all three controls — sit below, surfacing the active owl's first name, flanked (lg+) by two dimmed integration-logo strips (Google/X/LinkedIn/Slack/Notion and Outlook/Microsoft/Canva/Gamma/Phone) that allude to the tools a Nightowl can operate. Data-driven via the NIGHTOWLS array (name/title/img) — add entries to grow the parliament. Meant to sit between the hero prompt box and the marketplace note.
 */

interface Nightowl {
  name: string;
  title: string;
  img: string;
}

const IMG_BASE =
  "https://storage.googleapis.com/ployai/29ab5b5b-8bd1-4d33-a65a-8cfe28044d4f/user/";

const NIGHTOWLS: Nightowl[] = [
  { name: "Sela Talons", title: "Sales Assistant", img: `${IMG_BASE}d8b8ac4e-ai-generated-1782968563383.png` },
  { name: "Warren Feathers", title: "Financial Analyst", img: `${IMG_BASE}f52c04d0-ai-generated-1782968565432.png` },
  { name: "Justice Hootley", title: "Legal Counsel", img: `${IMG_BASE}50e5d3c6-ai-generated-1782968568259.png` },
  { name: "Marlo Plume", title: "Marketing Strategist", img: `${IMG_BASE}d3816d6e-ai-generated-1782968574849.png` },
  { name: "Ada Nightingale", title: "Data Scientist", img: `${IMG_BASE}03ea7357-ai-generated-1782968579572.png` },
  { name: "Etta Quill", title: "Executive Assistant", img: `${IMG_BASE}88f8419e-ai-generated-1782968601750.png` },
  { name: "Sunny Beak", title: "Customer Support Lead", img: `${IMG_BASE}fcea1b9d-ai-generated-1782968606329.png` },
  { name: "Talia Sourcer", title: "Recruiter", img: `${IMG_BASE}058a9fc3-ai-generated-1782968608465.png` },
  { name: "Ledger Owlbright", title: "Accountant", img: `${IMG_BASE}3ef8d78b-ai-generated-1782968616742.png` },
  { name: "Otto Swift", title: "Operations Manager", img: `${IMG_BASE}4aa51716-ai-generated-1782968619330.png` },
];

interface Props {
  heading?: string;
  owls?: Nightowl[];
}

export default function NightowlHireCarousel({
  heading = "Hire a Nightowl",
  owls = NIGHTOWLS,
}: Props) {
  const swiperRef = useRef<SwiperClass | null>(null);
  const [active, setActive] = useState(0);
  const activeOwl = owls[active] ?? owls[0];
  // Repeat the roster so Swiper's loop always has enough buffered slides on both
  // sides — otherwise the right side blanks out on the first couple of moves.
  const loopOwls = [...owls, ...owls, ...owls];

  return (
    <div className="relative z-20 flex w-full flex-col items-center">
        <div className="mb-1 flex flex-col items-center gap-0.5 text-center">
        <span className="font-mono text-[clamp(0.72rem,1.7vh,1.05rem)] uppercase tracking-[0.28em] text-[#39FF14]">
          Parliament Marketplace
        </span>
        <h2 className="flex items-center justify-center gap-1.5 font-heading text-[clamp(0.85rem,1.7vh,1.25rem)] font-normal tracking-tight text-ploy-neutral-inverse-50">
          <span>Hire your</span>
          <img src="/nightowl-wordmark.png" alt="Nightowl" className="h-[0.78em] w-auto" />
        </h2>
      </div>

      {/* Dimmed to 75% brightness until hovered, so the marketplace doesn't pull
          focus from hatching until someone is ready to explore it. */}
      <div className="group/marketplace flex w-full flex-col items-center brightness-[0.75] transition-[filter] duration-500 ease-out hover:brightness-100 focus-within:brightness-100">
      <div className="relative w-full">
      <Swiper
        modules={[Autoplay, Keyboard, A11y]}
        onSwiper={(s) => {
          swiperRef.current = s;
          setActive(s.realIndex % owls.length);
        }}
        onSlideChange={(s) => setActive(s.realIndex % owls.length)}
        grabCursor
        centeredSlides
        loop
        slidesPerView="auto"
        spaceBetween={18}
        speed={500}
        keyboard={{ enabled: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
        className="w-full !overflow-hidden !px-6 !py-[clamp(0.25rem,0.8vh,0.5rem)]"
      >
        {loopOwls.map((owl, i) => (
          <SwiperSlide
            key={`${owl.name}-${i}`}
            className="!w-[clamp(74px,10.5vh,130px)]"
            onClick={() => swiperRef.current?.slideToLoop(i)}
          >
            <div className="group relative aspect-[200/255] w-full origin-center scale-[0.92] overflow-hidden rounded-2xl border border-[#39FF14]/60 opacity-90 shadow-[0_18px_50px_-12px_rgba(0,0,0,0.85)] transition-[transform,opacity] duration-500 [.swiper-slide-active_&]:scale-100 [.swiper-slide-active_&]:opacity-100 [.swiper-slide-active_&]:ring-1 [.swiper-slide-active_&]:ring-[#39FF14]/80">
              <img
                src={owl.img}
                alt={`${owl.name} — ${owl.title}`}
                draggable={false}
                loading="lazy"
                className="h-full w-full select-none object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent px-3 pb-3 pt-10 text-left">
                <span className="block font-heading text-[0.95rem] font-medium leading-tight text-white">
                  {owl.name}
                </span>
                <span className="mt-0.5 block font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[#39FF14]">
                  {owl.title}
                </span>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
        {/* Matching strong fades on both edges, so the first and last cards dissolve
            into the background and the parliament reads as an endless roster. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[16%] bg-gradient-to-r from-black via-black/85 to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[16%] bg-gradient-to-l from-black via-black/85 to-transparent"
        />
      </div>

      {/* Controls — integration logos flank the prev / Hire / next cluster. */}
      <div className="mt-[clamp(0.15rem,0.7vh,0.35rem)] flex items-center gap-4">
        <div className="hidden items-center gap-3.5 opacity-40 lg:flex">
          {LEFT_TOOLS.map((t) => (
            <ToolLogo key={t.label} tool={t} />
          ))}
        </div>
        <GlassLink
          as="button"
          type="button"
          surface
          sheenSize={110}
          sheenColor="#39FF14"
          aria-label="Previous Nightowl"
          onClick={() => swiperRef.current?.slidePrev()}
          className="flex h-[clamp(2rem,4.2vh,2.5rem)] w-[clamp(2rem,4.2vh,2.5rem)] items-center justify-center rounded-lg border border-white/20 text-ploy-neutral-inverse-100 hover:text-white"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
        </GlassLink>

        <GlassLink
          as="button"
          type="button"
          surface
          sheenSize={110}
          sheenColor="#39FF14"
          aria-label={`Hire ${activeOwl.name}, ${activeOwl.title}`}
          className="flex h-[clamp(2rem,4.2vh,2.5rem)] items-center justify-center rounded-lg border border-[#39FF14] px-6 font-mono text-[0.78rem] font-bold uppercase tracking-[0.16em] text-white transition-colors"
        >
          Hire {activeOwl.name.split(" ")[0]}
        </GlassLink>

        <GlassLink
          as="button"
          type="button"
          surface
          sheenSize={110}
          sheenColor="#39FF14"
          aria-label="Next Nightowl"
          onClick={() => swiperRef.current?.slideNext()}
          className="flex h-[clamp(2rem,4.2vh,2.5rem)] w-[clamp(2rem,4.2vh,2.5rem)] items-center justify-center rounded-lg border border-white/20 text-ploy-neutral-inverse-100 hover:text-white"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
        </GlassLink>
        <div className="hidden items-center gap-3.5 opacity-40 lg:flex">
          {RIGHT_TOOLS.map((t) => (
            <ToolLogo key={t.label} tool={t} />
          ))}
        </div>
      </div>
      </div>
    </div>
  );
}
