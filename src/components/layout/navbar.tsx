import NavbarIcon1 from "../svgs/navbar-icon-1";
import NavbarIcon2 from "../svgs/navbar-icon-2";

/**
 * @ployComponent
 * @ployComponentId navbar
 * @ployComponentType component
 * @ployComponentPattern navbar
 * @ployComponentDescription Fixed top navigation bar with logo, theme toggle, request access button, and nav links
 */
export default function Navbar() {
  return (
    <header className="border-solid border-ploy-border-primary/10 bg-ploy-background-primary/40 fixed z-[1000] backdrop-blur-[50px] duration-300 ease-[ease-out] border-b top-0 inset-x-0">
      <div className="max-w-screen-xl mx-auto px-6 py-3">
        <div className="flex justify-between items-center">
          <a href="https://www.nightowl.com/" className="[color:inherit] block">
            <img
              alt="Nightowl"
              width="200"
              height="60"
              src="https://www.nightowl.com/nightowl-white-only.svg"
              className="w-[12.5rem] object-contain overflow-clip"
            />
          </a>
          <div className="flex items-center gap-3">
            <div className="relative flex justify-center items-center">
              <div
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, rgba(99, 102, 241, 0.12), rgba(168, 85, 247, 0.1), rgba(236, 72, 153, 0.12))",
                }}
                className="pointer-events-none absolute opacity-0 blur-[10px] transition-opacity duration-300 ease-[ease-out] rounded-md -inset-0.5"
              />
              <button
                style={{ fontVariationSettings: "inherit" }}
                className="font-heading bg-[rgba(255,255,255,0.04)] font-medium text-sm relative block shadow-[0px_2px_10px_0px_color-mix(in_srgb,var(--ploy-neutral-primary)_20%,transparent)] backdrop-blur-md cursor-pointer duration-300 ease-in-out px-6 py-1.5 rounded-lg before:content-[''] before:[background-image:linear-gradient(135deg,_rgba(255,_255,_255,_0.25),_rgba(255,_255,_255,_0.07),_rgba(255,_255,_255,_0.18),_rgba(255,_255,_255,_0.05),_rgba(255,_255,_255,_0.22))] before:[background-origin:border-box] before:[mask-image:linear-gradient(rgb(255,_255,_255)_0px,_rgb(255,_255,_255)_0px),_linear-gradient(rgb(255,_255,_255)_0px,_rgb(255,_255,_255)_0px)] before:[mask-size:auto,auto] before:[mask-repeat:repeat,repeat] before:absolute before:inset-0 before:pointer-events-none before:transition-[background] before:duration-300 before:ease-[ease-out] before:border before:border-solid before:rounded-[0.5rem] before:border-ploy-text-inverse/0 overflow-hidden"
                data-ploy-hover="h1"
                data-ploy-hover-anchor="h1"
              >
                <div
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, rgba(0, 0, 0, 0), rgba(99, 102, 241, 0.3), rgba(168, 85, 247, 0.25), rgba(236, 72, 153, 0.3), rgba(0, 0, 0, 0))",
                  }}
                  className="pointer-events-none h-px absolute opacity-40 transition-opacity duration-300 ease-[ease-out] bottom-0 inset-x-[15%]"
                  data-ploy-refactor-hint="refactor-to-use-margin-padding-gap"
                />
                <span className="text-ploy-neutral-inverse-50/80 relative z-10 transition-[color] duration-300 ease-[ease-out]">
                  {" " + "Request Access"}
                </span>
              </button>
            </div>
            <div className="flex items-center gap-2">
              <a
                href="https://x.com/nightowlai_"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Nightowl AI on X (Twitter)"
                className="border-solid border-ploy-neutral-inverse-s0/10 [color:inherit] bg-ploy-background-inverse/5 w-[2.125rem] h-[2.125rem] flex justify-center items-center backdrop-blur duration-[0.25s] rounded-lg border"
              >
                <NavbarIcon1 />
              </a>
              <a
                href="https://www.linkedin.com/company/nightowlai/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Nightowl AI on LinkedIn"
                className="border-solid border-ploy-neutral-inverse-s0/10 [color:inherit] bg-ploy-background-inverse/5 w-[2.125rem] h-[2.125rem] flex justify-center items-center backdrop-blur duration-[0.25s] rounded-lg border"
              >
                <NavbarIcon2 />
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
