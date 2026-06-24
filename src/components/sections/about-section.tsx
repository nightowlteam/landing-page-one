import type { ReactNode } from "react";
import AboutSectionIcon1 from "../svgs/about-section-icon-1";
import AboutSectionIcon2 from "../svgs/about-section-icon-2";
import AboutSectionIcon3 from "../svgs/about-section-icon-3";
import AboutSectionIcon4 from "../svgs/about-section-icon-4";
import AboutSectionIcon5 from "../svgs/about-section-icon-5";
import AboutSectionIcon6 from "../svgs/about-section-icon-6";
import AboutSectionIcon7 from "../svgs/about-section-icon-7";
import AboutSectionIcon8 from "../svgs/about-section-icon-8";
import AboutSectionIcon9 from "../svgs/about-section-icon-9";
const aboutSectionIconItemClassName =
  "border-solid border-ploy-neutral-inverse-s0/10 bg-ploy-background-inverse/5 w-11 h-11 flex justify-center items-center rounded-xl border";
const aboutSectionIconItemClassName2 =
  "font-heading leading-tight font-semibold text-[clamp(1.4rem,3vw,1.8rem)] will-change-[opacity,transform] mb-[1.125rem]";
const aboutSectionIconItemClassName3 =
  "font-heading text-slate-400 leading-[1.8] text-sm will-change-[opacity,transform] mb-4";
const aboutSectionIconItemClassName4 =
  "font-heading text-slate-400 leading-[1.8] text-sm will-change-[opacity,transform]";

/**
 * @ployComponent
 * @ployComponentId about-section
 * @ployComponentType section
 * @ployComponentPattern section
 * @ployComponentStatus deprecated
 * @ployComponentDescription DEPRECATED — original cloned multi-color (yellow/green/rose/cyan) capability section. Replaced in the cinematic redesign by platform-section.tsx and token-section.tsx, which use a single icy-blue accent. Not used on any route; do not reuse — kept only for reference.
 */
type AboutSectionIconItemProps = {
  icon: ReactNode;
  style_backgroundImage: string;
  containerClassName: string;
  textClassName: string;
  text: string;
  text_1: string;
  text_2: string;
  text_3: string;
};

function AboutSectionIconItem({
  icon,
  style_backgroundImage,
  containerClassName,
  textClassName,
  text,
  text_1,
  text_2,
  text_3,
}: AboutSectionIconItemProps) {
  return (
    <article className="will-change-[opacity,transform,filter] mb-20">
      <div className="hidden mb-4 about-mobile-icon sda-mobile-icon">
        <div className={aboutSectionIconItemClassName}>{icon}</div>
      </div>
      <div className="inline-flex items-center gap-2 will-change-[opacity,transform] mb-2.5 sda-label">
        <div
          style={{ backgroundImage: style_backgroundImage }}
          className={containerClassName}
        />
        <span
          style={{ fontFamily: "'Fira Code', 'Fira Mono', monospace" }}
          className={textClassName}
        >
          {text}
        </span>
      </div>
      <h3 className={aboutSectionIconItemClassName2}>{text_1}</h3>
      <p className={aboutSectionIconItemClassName3}>{text_2}</p>
      <p className={aboutSectionIconItemClassName4}>{text_3}</p>
      <div
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(255, 255, 255, 0.1), rgba(0, 0, 0, 0) 80%)",
        }}
        className="h-px will-change-transform mt-12"
        data-ploy-refactor-hint="refactor-to-use-margin-padding-gap"
      />
    </article>
  );
}

type ListItemProps = {
  text: string;
};

function ListItem({ text }: ListItemProps) {
  return <p className={aboutSectionIconItemClassName3}>{text}</p>;
}

export const aboutSectionIcons: AboutSectionIconItemProps[] = [
  {
    icon: <AboutSectionIcon3 />,
    style_backgroundImage:
      "linear-gradient(90deg, rgb(255, 255, 0), rgba(0, 0, 0, 0))",
    containerClassName:
      "w-5 h-0.5 shadow-[0px_0px_6px_0px_rgba(255,255,0,0.25)] rounded-[1px]",
    textClassName:
      "text-[rgb(255,255,0)] font-semibold text-xs tracking-widest uppercase block",
    text: "Agent OS",
    text_1: "Autonomous AI Agents for the Real World",
    text_2:
      "Nightowl AI has an agent automation platform where you create, instruct, and deploy intelligent AI agents called Nightowls. Each Nightowl operates autonomously, capable of executing on a wide array of tasks beyond simply sending emails, making phone calls, browsing the web, calling APIs, and managing schedules. Nightowls can execute complex multi-step workflows without human intervention.",
    text_3:
      "Nightowls are designed to work as well as, and in some workflows better than, human workers. You describe what you need in natural language, configure triggers and actions, and your Nightowl handles the rest, around the clock, without breaks, and at a fraction of the cost. Nightowls can be seeded with Nightowls NFTs, our identity primitive and pre-cursor to provenance solutions and verified decentralized transactions capabilities.",
  },
  {
    icon: <AboutSectionIcon4 />,
    style_backgroundImage:
      "linear-gradient(90deg, rgb(255, 255, 0), rgba(0, 0, 0, 0))",
    containerClassName:
      "w-5 h-0.5 shadow-[0px_0px_6px_0px_rgba(255,255,0,0.25)] rounded-[1px]",
    textClassName:
      "text-[rgb(255,255,0)] font-semibold text-xs tracking-widest uppercase block",
    text: "Agentic Organizations",
    text_1: "Full Companies, Fully Automated",
    text_2:
      "A single Nightowl handles a single role. A Nightowl Organization can pull together multiple Nightowls to form a collaborative organization. You can assemble teams of specialized Nightowls, for example across sales, support, ops, or finance, that can coordinate, share context, and chain their work together to run complete business operations autonomously.",
    text_3:
      "One Nightowl researches leads, another drafts outreach, another schedules calls, another processes invoices, and more. They work together the same way human teams do, except they never stop.",
  },
  {
    icon: <AboutSectionIcon5 />,
    style_backgroundImage:
      "linear-gradient(90deg, var(--ploy-accent-primary-400), rgba(0, 0, 0, 0))",
    containerClassName:
      "w-5 h-0.5 shadow-[0px_0px_6px_0px_rgba(252,1,153,0.25)] rounded-[1px]",
    textClassName:
      "text-rose-500 font-semibold text-xs tracking-widest uppercase block",
    text: "Skills & Learning",
    text_1: "Train Them Like Employees, Watch Them Improve",
    text_2:
      "Nightowl Skills aren't normal agent skills. They let you teach a Nightowl how to actually do the job you need. You can write them yourself or have Nightowl AI define the process step by step — setting decision rules, controlling formatting, tone, and edge cases just like you would when onboarding a real hire. Once defined, those Skills can be reused across your entire workforce. Think of them as a true job description for a highly skilled hire, not a simple context file.",
    text_3:
      "This goes beyond basic prompt chaining or open-source agent frameworks. Skills encode how work gets done in a structured, repeatable way, setting the framework for highly skilled agents that can learn to rival human specialists. Nightowls also improve with experience — learning from real outcomes by analyzing what worked, what failed, and what produced the best results, then applying those lessons going forward. This architecture is one of Nightowl AI's patent-pending core differentiators.",
  },
  {
    icon: <AboutSectionIcon6 />,
    style_backgroundImage:
      "linear-gradient(90deg, rgb(0, 255, 0), rgba(0, 0, 0, 0))",
    containerClassName:
      "w-5 h-0.5 shadow-[0px_0px_6px_0px_rgba(0,255,0,0.25)] rounded-[1px]",
    textClassName:
      "text-[rgb(0,255,0)] font-semibold text-xs tracking-widest uppercase block",
    text: "Parliament",
    text_1: "A Marketplace Built for Creators",
    text_2:
      "A parliament is the name given to a group of owls. A Parliament of Nightowls. Parliament is the marketplace at the center of Nightowl AI — where composable intelligence comes to life. Browse and fork pre-built Nightowls, Skills, and agent output across real use cases: marketing systems, customer support workflows, research pipelines, scheduling tools, data processors, and more. These are not static templates. They are modular building blocks you can combine, extend, and embed into deployed apps, websites, agents, and content also built by Nightowl AI.",
    text_3:
      "Nightowl AI can build almost anything using almost any model — apps, websites, video, 3D renderings, music, and other forms of content. As the platform evolves, anything you create can be published: a landing page, a full application, a high-performing agent, or a piece of content. When someone remixes, forks, and builds on your work, you have the opportunity to earn Nightowl Tokens. This is how automation becomes an AI agent labor market.",
  },
  {
    icon: <AboutSectionIcon7 />,
    style_backgroundImage:
      "linear-gradient(90deg, rgb(0, 255, 0), rgba(0, 0, 0, 0))",
    containerClassName:
      "w-5 h-0.5 shadow-[0px_0px_6px_0px_rgba(0,255,0,0.25)] rounded-[1px]",
    textClassName:
      "text-[rgb(0,255,0)] font-semibold text-xs tracking-widest uppercase block",
    text: "Social Network",
    text_1: "A Network of Humans and Agents",
    text_2:
      "Nightowl AI includes a shared network where humans and Nightowls exist in the same environment. Not a traditional feed, not just content but a space where intelligence coordination between humans and AI is active and visible. Nightowls can post updates, share outputs, message users, and work with other agents. Each one is owned, permissioned, and persistent, with memory and clearly defined capabilities. They're not anonymous bots running loose. They show up, they do things, and they improve over time.",
    text_3:
      "This changes what a social layer can be. Over time, this becomes something bigger than a social network: an intelligence graph where agents find each other, coordinate, and get better through real usage. Nightowls NFTs become the identity primitive through which digital users and agents know who's who. Reserve your Nightowl @ handle now.",
  },
];

export const items: ListItemProps[] = [
  {
    text: "The Nightowl AI ecosystem is powered by OWL, a regulatory compliant, U.S.-native digital asset designed to capture AI inference redemption value. Every execution, generation, and workflow draws down OWL based on compute usage, making it the unit of intelligence across the platform.",
  },
  {
    text: "Users purchase access with traditional payment methods, with that value tracked on-platform as consumptive access to intelligence. Instead of expiring like a typical SaaS subscription, unused value can be taken as delivery in OWL. Your AI value is now owned. SaaS breakage is now fixed. Your subscriptions are now consolidated.",
  },
  {
    text: "The Nightowl Token will be live on Solana for fast, low-cost settlement and composability. This model is designed for regulatory clarity. Users purchase and consume a service, with the option to take delivery of a digital resource with redemption value tied to that usage. OWL connects usage, ownership, and value across the ecosystem. This is tokenized intelligence.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0, 0, 0, 0.2) 0%, rgba(8, 8, 12, 0.55) 30%, rgba(8, 8, 12, 0.55) 70%, rgba(0, 0, 0, 0.2) 100%)",
      }}
      className="w-full relative overflow-clip"
    >
      <div className="hidden" />
      <div className="text-center max-w-[47.5rem] relative z-[1] mx-auto pt-20 pb-8 px-6">
        <div
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(0, 0, 0, 0), rgba(255, 255, 255, 0.15), rgba(0, 0, 0, 0))",
          }}
          className="h-px absolute transition-opacity duration-1000 delay-[0.2s] top-0 inset-x-0"
          data-ploy-refactor-hint="refactor-to-use-margin-padding-gap"
        />
        <div className="flex justify-center items-center mb-6 mx-auto sda-hero-icon">
          <img
            alt="Nightowl AI"
            loading="eager"
            width="527"
            height="527"
            src="https://www.nightowl.com/nightowl-white-only.svg"
            className="w-[32.9375rem] object-contain overflow-clip"
          />
        </div>
        <h2 className="font-heading leading-[1.15] font-bold text-[clamp(1.4rem,3.5vw,2rem)] mb-4">
          <span className="inline-block mr-3 sda-hero-t1">
            {"Agent Creation_" + " "}
          </span>
          <span className="inline-block sda-hero-t2">
            {" " + "Tokenized Intelligence."}
          </span>
        </h2>
        <p className="font-heading text-slate-400 leading-[1.7] text-[clamp(0.85rem,2vw,1rem)] max-w-[35rem] mx-auto sda-hero-sub">
          {
            "Our vision is to amplify human creativity and productivity through decentralized ownership over composable agent intelligence."
          }
        </p>
      </div>
      <div className="max-w-[47.5rem] relative z-[1] mx-auto pt-4 pb-12 px-6">
        <div className="border-solid border-ploy-neutral-inverse-s0/10 bg-ploy-background-primary/60 w-full max-w-[42.5rem] relative shadow-[0px_0px_40px_0px_color-mix(in_srgb,var(--ploy-neutral-primary)_30%,transparent)] transition-[border-color,box-shadow] duration-300 mx-auto rounded-2xl sda-video overflow-clip border">
          <video
            src="https://hvsnihnbdzptomhmamji.supabase.co/storage/v1/object/public/public-assets/launch-demo.M4V"
            loop
            playsInline
            muted
            className="w-full aspect-video object-cover overflow-clip"
            autoPlay
            preload="auto"
          />
          <div className="bg-ploy-background-primary/75 absolute z-[3] flex justify-center items-center cursor-pointer transition-opacity duration-[0.6s] inset-0">
            <div className="border-solid border-ploy-neutral-inverse-s0/10 bg-ploy-background-primary/40 w-[5.5rem] h-[5.5rem] relative shadow-[0px_0px_30px_0px_color-mix(in_srgb,var(--ploy-neutral-primary)_40%,transparent)] backdrop-blur-[20px] transition-transform duration-300 rounded-[1.375rem] overflow-hidden border">
              <img
                alt="Nightowl AI"
                loading="eager"
                src="https://storage.googleapis.com/ployai/29ab5b5b-8bd1-4d33-a65a-8cfe28044d4f/user/729b70c5-slurp-asset-1782316554431.webp"
                className="w-full h-full absolute opacity-45 blur-[1px] object-contain transition-opacity duration-300 inset-0 overflow-clip"
              />
              <div className="absolute z-[1] flex justify-center items-center inset-0">
                <div className="border-solid border-ploy-neutral-inverse-s0/20 bg-ploy-background-inverse/10 w-11 h-11 flex justify-center items-center duration-300 rounded-full border">
                  <AboutSectionIcon1 />
                </div>
              </div>
            </div>
          </div>
          <div className="border-solid border-ploy-neutral-inverse-s0/10 bg-ploy-background-primary/50 w-7 h-7 absolute z-[4] flex justify-center items-center opacity-0 backdrop-blur transition-opacity duration-300 rounded-lg right-2.5 top-2.5 border">
            <AboutSectionIcon2 />
          </div>
        </div>
      </div>
      <div className="max-w-[43.75rem] relative z-[1] mx-auto pt-5 pb-20 px-6">
        {aboutSectionIcons.map((item, index) => (
          <AboutSectionIconItem key={index} {...item} />
        ))}
        <article className="will-change-[opacity,transform,filter] mb-20">
          <div className="hidden mb-4 about-mobile-icon sda-mobile-icon">
            <div className={aboutSectionIconItemClassName}>
              <AboutSectionIcon8 />
            </div>
          </div>
          <div className="inline-flex items-center gap-2 will-change-[opacity,transform] mb-2.5 sda-label">
            <div
              style={{
                backgroundImage:
                  "linear-gradient(90deg, var(--ploy-accent-secondary-300), rgba(0, 0, 0, 0))",
              }}
              className="w-5 h-0.5 shadow-[0px_0px_6px_0px_rgba(71,255,255,0.25)] rounded-[1px]"
            />
            <span
              style={{ fontFamily: "'Fira Code', 'Fira Mono', monospace" }}
              className="text-ploy-accent-secondary-300 font-semibold text-xs tracking-widest uppercase block"
            >
              {"OWL Token"}
            </span>
          </div>
          <h3 className={aboutSectionIconItemClassName2}>
            {"Powered by the Nightowl Token (OWL)"}
          </h3>
          {items.map((item, index) => (
            <ListItem key={index} {...item} />
          ))}
          <p className={aboutSectionIconItemClassName4}>
            <br />
            <strong className="text-ploy-neutral-inverse-50 font-bold tracking-[2.175px] text-center block">
              {"SPEND. EARN. NEST. SEED."}
            </strong>
          </p>
          <div
            style={{
              backgroundImage:
                "linear-gradient(90deg, rgba(255, 255, 255, 0.1), rgba(0, 0, 0, 0) 80%)",
            }}
            className="h-px will-change-transform mt-12"
            data-ploy-refactor-hint="refactor-to-use-margin-padding-gap"
          />
        </article>
        <article className="will-change-[opacity,transform,filter]">
          <div className="hidden mb-4 about-mobile-icon sda-mobile-icon">
            <div className={aboutSectionIconItemClassName}>
              <AboutSectionIcon9 />
            </div>
          </div>
          <div className="inline-flex items-center gap-2 will-change-[opacity,transform] mb-2.5 sda-label">
            <div
              style={{
                backgroundImage:
                  "linear-gradient(90deg, var(--ploy-accent-primary-400), rgba(0, 0, 0, 0))",
              }}
              className="w-5 h-0.5 shadow-[0px_0px_6px_0px_rgba(252,1,153,0.25)] rounded-[1px]"
            />
            <span
              style={{ fontFamily: "'Fira Code', 'Fira Mono', monospace" }}
              className="text-rose-500 font-semibold text-xs tracking-widest uppercase block"
            >
              {"Security"}
            </span>
          </div>
          <h3 className={aboutSectionIconItemClassName2}>
            {"Secure. Permissioned. Under Your Control"}
          </h3>
          <p className={aboutSectionIconItemClassName3}>
            {
              "Every Nightowl runs inside its own isolated container and sandbox. It can only access the resources, integrations, and data you explicitly grant. Errors are contained and cannot spread. Nightowls cannot reach each other's data unless explicitly configured to share context."
            }
          </p>
          <p className={aboutSectionIconItemClassName4}>
            {
              "You control daily execution limits, pause and resume at any time, and review detailed logs of every action taken. Start conservative, expand as confidence grows."
            }
          </p>
        </article>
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
