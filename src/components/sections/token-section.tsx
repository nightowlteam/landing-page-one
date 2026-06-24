import { Keyword } from "@/components/ui/keyword";

/**
 * @ployComponent
 * @ployComponentId token-section
 * @ployComponentType section
 * @ployComponentPattern feature
 * @ployComponentStatus stable
 * @ployComponentDescription OWL token + security narrative on black for Nightowl AI. Two editorial blocks separated by a hairline: the Nightowl Token (OWL) explainer closing on a mono "SPEND. EARN. NEST. SEED." line, and a Security block (anchor id="security"). Mono labels with a single icy-blue slit accent; no neon multi-color labels.
 */
function HairlineLabel({ label }: { label: string }) {
  return (
    <div className="inline-flex items-center gap-2.5">
      <span className="block w-6 h-px bg-ploy-accent-primary shadow-[0_0_8px_0_var(--ploy-accent-primary)]" />
      <span className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-ploy-accent-primary">
        {label}
      </span>
    </div>
  );
}

const TOKEN_PARAGRAPHS = [
  "The Nightowl AI ecosystem is powered by OWL, a regulatory-compliant, U.S.-native digital asset designed to capture AI inference redemption value. Every execution, generation, and workflow draws down OWL based on compute usage, making it the unit of intelligence across the platform.",
  "Users purchase access with traditional payment methods, tracked on-platform as consumptive access to intelligence. Instead of expiring like a typical SaaS subscription, unused value can be taken as delivery in OWL. Your AI value is now owned. SaaS breakage is now fixed. Your subscriptions are now consolidated.",
  "The Nightowl Token will be live on Solana for fast, low-cost settlement and composability. Users purchase and consume a service, with the option to take delivery of a digital resource whose redemption value is tied to that usage. OWL connects usage, ownership, and value across the ecosystem. This is tokenized intelligence.",
];

export default function TokenSection() {
  return (
    <section id="token" className="relative w-full bg-black">
      <div className="max-w-4xl mx-auto px-6 py-24 md:py-32">
        {/* OWL token */}
        <div className="max-w-2xl">
          <HairlineLabel label="OWL Token" />
          <h2 className="font-heading font-medium leading-[1.05] tracking-tight text-balance text-ploy-neutral-inverse-50 text-[clamp(2rem,4.5vw,3.25rem)] mt-6">
            Powered by the Nightowl <Keyword>Token</Keyword>.
          </h2>
          <div className="mt-6 space-y-5">
            {TOKEN_PARAGRAPHS.map((p, i) => (
              <p
                key={i}
                className="font-sans text-ploy-neutral-inverse-400 leading-relaxed text-base"
              >
                {p}
              </p>
            ))}
          </div>
          <p className="font-mono text-sm uppercase tracking-[0.32em] text-ploy-neutral-inverse-50 mt-10">
            Spend. Earn. Nest. Seed.
          </p>
        </div>

        {/* Security */}
        <div
          id="security"
          className="mt-16 pt-16 border-t border-white/10 max-w-2xl scroll-mt-24"
        >
          <HairlineLabel label="Security" />
          <h2 className="font-heading font-medium leading-[1.05] tracking-tight text-balance text-ploy-neutral-inverse-50 text-[clamp(1.8rem,3.5vw,2.5rem)] mt-6">
            Secure. Permissioned. Under your <Keyword>control</Keyword>.
          </h2>
          <p className="font-sans text-ploy-neutral-inverse-400 leading-relaxed text-base mt-5">
            Every Nightowl runs inside its own isolated container and sandbox. It
            can only access the resources, integrations, and data you explicitly
            grant. Errors are contained and cannot spread, and Nightowls cannot
            reach each other&apos;s data unless explicitly configured to share
            context.
          </p>
          <p className="font-sans text-ploy-neutral-inverse-400 leading-relaxed text-base mt-4">
            You control daily execution limits, pause and resume at any time, and
            review detailed logs of every action taken. Start conservative,
            expand as confidence grows.
          </p>
        </div>
      </div>
    </section>
  );
}
