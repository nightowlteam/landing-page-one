import AboutSectionIcon1 from "../svgs/about-section-icon-1";
import MissionStatementSectionIcon1 from "../svgs/mission-statement-section-icon-1";
import MissionStatementSectionIcon2 from "../svgs/mission-statement-section-icon-2";
import NavbarIcon1 from "../svgs/navbar-icon-1";
import NavbarIcon2 from "../svgs/navbar-icon-2";

/**
 * @ployComponent
 * @ployComponentId mission-statement-section
 * @ployComponentType section
 * @ployComponentPattern cta
 * @ployComponentDescription Mission statement section with a video, short value proposition, and two call-to-action links
 */
export default function MissionStatementSection() {
  return (
    <section
      id="mission-statement"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0, 0, 0, 0.2) 0%, rgba(8, 8, 12, 0.55) 30%, rgba(8, 8, 12, 0.55) 70%, rgba(0, 0, 0, 0.2) 100%)",
      }}
      className="w-full relative overflow-clip"
    >
      <div
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(0, 0, 0, 0), rgba(255, 255, 255, 0.15), rgba(0, 0, 0, 0))",
        }}
        className="pointer-events-none h-px absolute top-0 inset-x-0"
        data-ploy-refactor-hint="refactor-to-use-margin-padding-gap"
      />
      <div className="max-w-[47.5rem] relative z-[1] flex flex-col items-center gap-12 mx-auto pt-[4.5rem] pb-20 px-6">
        <div className="border-solid border-ploy-neutral-inverse-s0/10 bg-ploy-background-primary/60 w-full max-w-[42.5rem] relative shadow-[0px_0px_60px_0px_color-mix(in_srgb,var(--ploy-neutral-primary)_40%,transparent)] transition-[border-color,box-shadow] duration-300 mx-auto rounded-[1.25rem] overflow-clip border">
          <video
            src="https://hvsnihnbdzptomhmamji.supabase.co/storage/v1/object/public/public-assets/pitch-clip.M4V"
            loop
            playsInline
            muted
            className="w-full aspect-video object-cover overflow-clip"
            autoPlay
            preload="auto"
          />
          <div className="pointer-events-none bg-ploy-background-primary/75 absolute z-[3] flex justify-center items-center cursor-default transition-opacity duration-[0.6s] inset-0">
            <div className="border-solid border-ploy-neutral-inverse-s0/10 bg-ploy-background-primary/40 w-[5.5rem] h-[5.5rem] relative shadow-[0px_0px_30px_0px_color-mix(in_srgb,var(--ploy-neutral-primary)_40%,transparent)] backdrop-blur-[20px] transition-transform duration-300 rounded-[1.375rem] overflow-hidden border">
              <img
                alt="Nightowl AI"
                loading="eager"
                src="https://storage.googleapis.com/ployai/29ab5b5b-8bd1-4d33-a65a-8cfe28044d4f/user/729b70c5-slurp-asset-1782316554431.webp"
                className="w-full h-full absolute opacity-45 blur-[1px] object-contain inset-0 overflow-clip"
              />
              <div className="absolute z-[1] flex justify-center items-center inset-0">
                <div className="border-solid border-ploy-neutral-inverse-s0/20 bg-ploy-background-inverse/10 w-11 h-11 flex justify-center items-center duration-300 rounded-full border">
                  <AboutSectionIcon1 />
                </div>
              </div>
            </div>
          </div>
          <div
            role="button"
            tabIndex={0}
            aria-label="Expand video"
            className="absolute z-[2] flex flex-col justify-center items-center gap-2.5 cursor-pointer transition-[background] duration-300 inset-0"
          >
            <div className="border-solid border-ploy-neutral-inverse-s0/10 bg-ploy-background-inverse/10 w-14 h-14 flex justify-center items-center opacity-0 backdrop-blur-md duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] rounded-full scale-[0.7] border">
              <MissionStatementSectionIcon1 />
            </div>
          </div>
          <div className="border-solid border-ploy-neutral-inverse-s0/10 bg-ploy-background-primary/50 w-7 h-7 absolute z-[4] flex justify-center items-center opacity-50 backdrop-blur transition-opacity duration-300 rounded-lg right-2.5 top-2.5 border">
            <MissionStatementSectionIcon2 />
          </div>
        </div>
        <p className="font-heading leading-snug font-semibold text-[clamp(1.25rem,3vw,1.75rem)] text-center max-w-screen-sm">
          {"Our mission is to expand human agency over AI."}
        </p>
        <div className="flex items-center gap-3">
          <a
            href="https://x.com/nightowlai_"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Nightowl AI on X (Twitter)"
            className="border-solid border-ploy-neutral-inverse-s0/10 [color:inherit] bg-ploy-background-inverse/5 w-10 h-10 flex justify-center items-center backdrop-blur duration-[0.25s] rounded-[0.625rem] border"
          >
            <NavbarIcon1 />
          </a>
          <a
            href="https://www.linkedin.com/company/nightowlai/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Nightowl AI on LinkedIn"
            className="border-solid border-ploy-neutral-inverse-s0/10 [color:inherit] bg-ploy-background-inverse/5 w-10 h-10 flex justify-center items-center backdrop-blur duration-[0.25s] rounded-[0.625rem] border"
          >
            <NavbarIcon2 />
          </a>
        </div>
      </div>
      <div
        style={{
          backgroundImage:
            "linear-gradient(to top, rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0))",
        }}
        className="pointer-events-none h-20 absolute z-0 bottom-0 inset-x-0"
        data-ploy-refactor-hint="refactor-to-use-margin-padding-gap"
      />
    </section>
  );
}
