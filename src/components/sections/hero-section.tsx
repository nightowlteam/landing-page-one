import HeroSectionIcon1 from "../svgs/hero-section-icon-1";
import HeroSectionIcon2 from "../svgs/hero-section-icon-2";

/**
 * @ployComponent
 * @ployComponentId hero-section
 * @ployComponentType section
 * @ployComponentPattern hero
 * @ployComponentDescription Hero section with large headline, supporting visual, primary request access CTA, and fundraising notice
 */
type ListItemProps = {
  className: string;
  text: string;
  separator?: string;
};

function ListItem({ className, text, separator }: ListItemProps) {
  return (
    <>
      <span data-ploy-animation-fx-hint="fade-in" className={className}>
        {text}
      </span>
      {separator}
    </>
  );
}

type ListItem3Props = {
  style_animationName: string;
  style_animationDuration: string;
  style_animationTimingFunction: string;
  style_animationIterationCount: string;
  style_backgroundImage: string;
  className: string;
};

function ListItem3({
  style_animationName,
  style_animationDuration,
  style_animationTimingFunction,
  style_animationIterationCount,
  style_backgroundImage,
  className,
}: ListItem3Props) {
  return (
    <div
      style={{
        animationName: style_animationName || undefined,
        animationDuration: style_animationDuration || undefined,
        animationTimingFunction: style_animationTimingFunction || undefined,
        animationIterationCount: style_animationIterationCount || undefined,
        backgroundImage: style_backgroundImage || undefined,
      }}
      className={className}
    />
  );
}

export const items: ListItemProps[] = [
  {
    className:
      "inline-block duration-[0.6s] ease-[cubic-bezier(0.34,1.56,0.64,1)] delay-[0.4s] mr-2.5",
    text: "The",
  },
  {
    className:
      "inline-block duration-[0.6s] ease-[cubic-bezier(0.34,1.56,0.64,1)] delay-[0.48s] mr-2.5",
    text: "AI",
  },
  {
    className:
      "inline-block duration-[0.6s] ease-[cubic-bezier(0.34,1.56,0.64,1)] delay-[0.56s] mr-2.5",
    text: "agent",
  },
  {
    className:
      "inline-block duration-[0.6s] ease-[cubic-bezier(0.34,1.56,0.64,1)] delay-[0.64s] mr-2.5",
    text: "labor",
  },
  {
    className:
      "inline-block duration-[0.6s] ease-[cubic-bezier(0.34,1.56,0.64,1)] delay-[0.72s] mr-2.5",
    text: "market",
  },
];

export const headlineTextSegments: ListItemProps[] = [
  {
    className:
      "inline-block duration-[0.6s] ease-[cubic-bezier(0.34,1.56,0.64,1)] delay-[0.8s] mr-2.5",
    text: "where",
  },
  {
    className:
      "inline-block duration-[0.6s] ease-[cubic-bezier(0.34,1.56,0.64,1)] delay-[0.88s] mr-2.5",
    text: "humans",
  },
  {
    className:
      "inline-block duration-[0.6s] ease-[cubic-bezier(0.34,1.56,0.64,1)] delay-[0.96s] mr-2.5",
    text: "own",
  },
  {
    className:
      "inline-block duration-[0.6s] ease-[cubic-bezier(0.34,1.56,0.64,1)] delay-[1.04s] mr-2.5",
    text: "the",
  },
  {
    className:
      "inline-block duration-[0.6s] ease-[cubic-bezier(0.34,1.56,0.64,1)] delay-[1.12s]",
    text: "intelligence.",
  },
];

export const items3: ListItem3Props[] = [
  {
    style_animationName: "ctaWhiteGlowBreathe",
    style_animationDuration: "3s",
    style_animationTimingFunction: "ease-in-out",
    style_animationIterationCount: "infinite",
    style_backgroundImage:
      "radial-gradient(rgba(255, 255, 255, 0.35) 0%, rgba(255, 255, 255, 0.15) 40%, rgba(0, 0, 0, 0) 70%)",
    className:
      "pointer-events-none absolute z-0 opacity-[0.598812] blur-lg transition-opacity duration-300 ease-[ease-out] rounded-[2.25rem] scale-[1.03571] -inset-4",
  },
  {
    style_animationName: "",
    style_animationDuration: "",
    style_animationTimingFunction: "",
    style_animationIterationCount: "",
    style_backgroundImage:
      "conic-gradient(from 88deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 65%, rgb(99, 102, 241) 72%, rgb(71, 255, 255) 80%, rgb(255, 255, 255) 88%, rgb(71, 255, 255) 92%, rgb(99, 102, 241) 96%, rgba(0, 0, 0, 0) 100%)",
    className:
      "pointer-events-none absolute -top-0.5 -right-0.5 -bottom-0.5 -left-0.5 z-[1] opacity-40 blur-md transition-opacity duration-300 ease-[ease-out] rounded-[1.375rem]",
  },
  {
    style_animationName: "",
    style_animationDuration: "",
    style_animationTimingFunction: "",
    style_animationIterationCount: "",
    style_backgroundImage:
      "conic-gradient(from 88deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 65%, rgb(99, 102, 241) 72%, rgb(71, 255, 255) 80%, rgb(255, 255, 255) 88%, rgb(71, 255, 255) 92%, rgb(99, 102, 241) 96%, rgba(0, 0, 0, 0) 100%)",
    className:
      "pointer-events-none absolute z-[2] rounded-[1.1875rem] -inset-px",
  },
  {
    style_animationName: "",
    style_animationDuration: "",
    style_animationTimingFunction: "",
    style_animationIterationCount: "",
    style_backgroundImage: "",
    className:
      "pointer-events-none bg-ploy-background-secondary/95 absolute z-[3] rounded-[1.1875rem] inset-px",
  },
];

export default function HeroSection() {
  return (
    <section
      id="hero"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0, 0, 0, 0.1) 0%, rgba(8, 8, 12, 0.4) 50%, rgba(0, 0, 0, 0.2) 100%)",
      }}
      className="w-full min-h-screen relative flex flex-col justify-center items-center pt-[3.75rem] overflow-hidden"
    >
      <div className="text-center max-w-screen-sm relative z-[1] flex flex-col items-center gap-7 transition-[padding-bottom] duration-[0.6s] ease-[cubic-bezier(0.34,1.56,0.64,1)] pb-10 px-6">
        <div className="flex flex-col items-center gap-0 transition-[gap] duration-[0.6s] ease-[cubic-bezier(0.34,1.56,0.64,1)]">
          <div
            data-ploy-animation-fx-hint="fade-in"
            className="w-[7.5rem] h-[7.5rem] relative z-[2] duration-[0.8s] ease-[cubic-bezier(0.34,1.56,0.64,1)] delay-[0.1s]"
          >
            <div className="border-solid border-ploy-neutral-inverse-s0/10 bg-ploy-background-primary/40 w-full h-full relative flex justify-center items-center shadow-[0px_0px_35px_0px_color-mix(in_srgb,var(--ploy-neutral-inverse)_50%,transparent),0px_0px_70px_0px_color-mix(in_srgb,var(--ploy-neutral-inverse)_25%,transparent),0px_0px_120px_0px_color-mix(in_srgb,var(--ploy-neutral-inverse)_12%,transparent),0px_1px_0px_0px_inset_color-mix(in_srgb,var(--ploy-neutral-inverse)_10%,transparent)] backdrop-blur-[20px] rounded-3xl overflow-hidden border">
              <img
                alt="Nightowl AI"
                src="https://storage.googleapis.com/ployai/29ab5b5b-8bd1-4d33-a65a-8cfe28044d4f/user/729b70c5-slurp-asset-1782316554431.webp"
                className="w-full h-full absolute object-contain transition-[opacity,filter] duration-300 ease-[ease-out] inset-0 overflow-clip"
              />
              <div
                style={{
                  animationName: "countdownPop",
                  animationDuration: "0.5s",
                  animationTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
                }}
                className="absolute z-[5] flex justify-center items-center cursor-pointer inset-0"
              >
                <div className="border-solid border-ploy-accent-secondary bg-ploy-background-accent-secondary/10 w-14 h-14 flex justify-center items-center shadow-[0px_0px_20px_0px_rgba(71,255,255,0.376)] duration-300 ease-[ease-out] rounded-full border-2">
                  <HeroSectionIcon1 />
                </div>
              </div>
            </div>
          </div>
          <div className="bg-ploy-background-primary/40 w-[25rem] h-0 max-w-[90vw] relative opacity-0 duration-[0.6s] ease-[cubic-bezier(0.34,1.56,0.64,1)] rounded-2xl overflow-hidden" />
        </div>
        <div>
          <h1 className="font-heading leading-[1.1] font-normal text-[clamp(2rem,6vw,2rem)]">
            {items.map((item, index) => (
              <ListItem
                key={index}
                {...item}
                separator={index < items.length - 1 ? " " : ""}
              />
            ))}
          </h1>
          <h1 className="font-heading leading-[1.1] font-normal text-[clamp(2rem,6vw,2rem)]">
            {headlineTextSegments.map((item, index) => (
              <ListItem
                key={index}
                {...item}
                separator={index < headlineTextSegments.length - 1 ? " " : ""}
              />
            ))}
          </h1>
        </div>
        <div
          data-ploy-animation-fx-hint="fade-in"
          className="transition-[opacity,transform,translate,scale,rotate] duration-700 ease-[ease,cubic-bezier(0.34,1.56,0.64,1)] delay-[1.3s]"
        >
          <div className="relative inline-flex justify-center items-center">
            {items3.map((item, index) => (
              <ListItem3 key={index} {...item} />
            ))}
            <button
              style={{ fontVariationSettings: "inherit" }}
              className="font-heading bg-ploy-button-secondary-background/80 font-medium relative z-[4] block shadow-[0px_4px_16px_0px_color-mix(in_srgb,var(--ploy-neutral-primary)_30%,transparent)] backdrop-blur cursor-pointer duration-300 ease-in-out px-10 py-[1.125rem] rounded-[1.125rem] overflow-hidden"
              data-ploy-component-type="button"
              data-ploy-component-variant="secondary"
            >
              <div
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, rgba(0, 0, 0, 0), rgba(168, 85, 247, 0.5), rgba(255, 255, 255, 0.4), rgba(168, 85, 247, 0.5), rgba(0, 0, 0, 0))",
                }}
                className="pointer-events-none h-px absolute opacity-60 transition-opacity duration-300 ease-[ease-out] top-0 inset-x-[5%]"
                data-ploy-refactor-hint="refactor-to-use-margin-padding-gap"
              />
              <div
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, rgba(99, 102, 241, 0.04) 0%, rgba(0, 0, 0, 0) 50%, rgba(236, 72, 153, 0.04) 100%)",
                }}
                className="pointer-events-none absolute transition-[background] duration-300 ease-[ease-out] rounded-[1.125rem] inset-0"
              />
              <span
                style={{
                  textShadow:
                    "rgba(248, 250, 252, 0.5) 0px 0px 12px, rgba(248, 250, 252, 0.3) 0px 0px 6px",
                }}
                className="relative z-10"
              >
                {" " + "Request Access"}
              </span>
            </button>
          </div>
        </div>
      </div>
      <button
        style={{ fontVariationSettings: "inherit" }}
        className="[color:inherit] -translate-x-1/2 [font-weight:inherit] absolute z-[1] flex flex-col items-center gap-1 opacity-85 cursor-pointer transition-opacity duration-700 delay-[2s] p-0 left-2/4 bottom-6"
      >
        <span
          style={{
            fontFamily: "'Fira Code', 'Fira Mono', monospace",
            textShadow: "rgba(255, 255, 255, 0.6) 0px 0px 12px",
          }}
          className="text-xs tracking-[2px] uppercase block my-4"
        >
          {"Reg D 506(c) / Reg S Fundraising Now"}
        </span>
        <span
          style={{
            fontFamily: "'Fira Code', 'Fira Mono', monospace",
            textShadow: "rgba(255, 255, 255, 0.6) 0px 0px 12px",
          }}
          className="text-xs tracking-[2px] uppercase block"
        >
          {"Explore"}
        </span>
        <HeroSectionIcon2 />
      </button>
      <div
        style={{
          backgroundImage:
            "linear-gradient(to top, rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0))",
        }}
        className="pointer-events-none h-[7.5rem] absolute z-0 bottom-0 inset-x-0"
        data-ploy-refactor-hint="refactor-to-use-margin-padding-gap"
      />
    </section>
  );
}
