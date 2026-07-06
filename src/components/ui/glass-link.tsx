import {
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type ElementType,
  type MouseEvent,
  type Ref,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

/**
 * @ployComponent
 * @ployComponentId glass-link
 * @ployComponentType component
 * @ployComponentPattern button
 * @ployComponentStatus stable
 * @ployComponentDescription Interactive glassmorphism control used across the cinematic Nightowl site for nav links, CTAs, social-icon buttons, and (via `as="button"`) real form buttons like the hero chatbox pills/actions/submit. Polymorphic: renders an `<a>` by default or a `<button>` when `as="button"` (pass `type`/`onClick` as usual). Renders the caller's own typography/border/radius/padding via `className`, then layers two decorative (aria-hidden) effects: a frosted glass fill (backdrop-blur, white tint, inset top highlight + soft drop shadow, hairline border) and a cursor-following neon-magenta radial sheen driven by --mx/--my custom props. Set `surface` to show the glass pill at rest so the element reads as a tactile button (Apple-style) and gently lifts (-translate-y) + brightens on hover; leave it off for hover-only reveal. On press it scales down and shifts the glass border to the neon-magenta accent for a tactile click reaction. Glass/sheen layers use rounded-[inherit] so they match any radius. Tune the sheen radius with `sheenSize` (px) and its color with `sheenColor` (defaults to neon-magenta accent; e.g. the Parliament nav link overrides it to neon green for a green-only hover glow). Keyboard/SR-safe; the effect layers are purely decorative.
 */
interface GlassLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "type"> {
  children: ReactNode;
  /** Render as an anchor (default) or a real button (for forms / onClick). */
  as?: "a" | "button";
  /** Button type when `as="button"`. */
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  /** Radius of the cursor-following sheen in px. Default 140. */
  sheenSize?: number;
  /**
   * Color of the cursor-following hover sheen. Defaults to the brand neon-magenta
   * accent. Override per-instance (e.g. neon green for the Parliament nav link) to
   * recolor only the hover glow while the rest state stays identical.
   */
  sheenColor?: string;
  /**
   * When true, the frosted glass pill is visible at rest (hairline border +
   * faint fill + inset highlight) so the element reads as a tactile button,
   * then brightens and lifts on hover. When false (default), the glass only
   * fades in on hover.
   */
  surface?: boolean;
}

export function GlassLink({
  className,
  children,
  sheenSize = 140,
  sheenColor = "var(--ploy-accent-primary)",
  surface = false,
  as = "a",
  ...rest
}: GlassLinkProps) {
  const ref = useRef<HTMLElement>(null);
  const [pressed, setPressed] = useState(false);

  function handleMove(e: MouseEvent<HTMLElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  }

  const Tag = as as ElementType;

  return (
    <Tag
      ref={ref as Ref<HTMLElement>}
      {...rest}
      onMouseMove={handleMove}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      className={cn(
        "group relative isolate inline-flex items-center justify-center overflow-hidden",
        "transition-all duration-300 ease-out",
        surface && !pressed && "hover:-translate-y-0.5",
        pressed ? "scale-[0.96]" : "scale-100",
        className,
      )}
    >
      {/* Frosted glass fill */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 rounded-[inherit] border backdrop-blur-md transition-all duration-300 ease-out",
          "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16),0_6px_20px_-8px_rgba(0,0,0,0.6)]",
          pressed
            ? "opacity-100 bg-white/[0.14] border-ploy-accent-primary/50"
            : surface
              ? "opacity-100 bg-white/[0.05] border-white/[0.14] group-hover:bg-white/[0.10] group-hover:border-white/25"
              : "opacity-0 bg-white/[0.06] border-white/10 group-hover:opacity-100",
        )}
      />
      {/* Cursor-following neon-magenta sheen */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(${sheenSize}px circle at var(--mx, 50%) var(--my, 50%), color-mix(in oklch, ${sheenColor} 38%, transparent), transparent 62%)`,
        }}
      />
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </Tag>
  );
}
