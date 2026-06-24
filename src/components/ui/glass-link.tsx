import {
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

/**
 * @ployComponent
 * @ployComponentId glass-link
 * @ployComponentType component
 * @ployComponentPattern button
 * @ployComponentStatus stable
 * @ployComponentDescription Interactive glassmorphism anchor used across the cinematic Nightowl site for nav links, CTAs, and social-icon buttons. Renders the caller's own typography/border/radius/padding via `className`, then layers two decorative (aria-hidden) effects that animate in on hover: a frosted glass fill (backdrop-blur, white tint, inset top highlight + drop shadow, border) and a cursor-following icy-blue radial sheen driven by --mx/--my custom props. On press it scales down and shifts the glass border to the icy-blue accent for a tactile click reaction. Glass/sheen layers use rounded-[inherit] so they match any radius. Tune the sheen radius with `sheenSize` (px). Keyboard/SR-safe; the effect layers are purely decorative.
 */
interface GlassLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  /** Radius of the cursor-following sheen in px. Default 140. */
  sheenSize?: number;
}

export function GlassLink({
  className,
  children,
  sheenSize = 140,
  ...rest
}: GlassLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [pressed, setPressed] = useState(false);

  function handleMove(e: MouseEvent<HTMLAnchorElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  }

  return (
    <a
      ref={ref}
      {...rest}
      onMouseMove={handleMove}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      className={cn(
        "group relative isolate inline-flex items-center justify-center overflow-hidden",
        "transition-all duration-300 ease-out",
        pressed ? "scale-[0.96]" : "scale-100",
        className,
      )}
    >
      {/* Frosted glass fill */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 rounded-[inherit] border backdrop-blur-md",
          "opacity-0 transition-all duration-300 ease-out group-hover:opacity-100",
          "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16),0_10px_30px_-12px_rgba(0,0,0,0.7)]",
          pressed
            ? "bg-white/[0.13] border-ploy-accent-primary/45"
            : "bg-white/[0.06] border-white/10",
        )}
      />
      {/* Cursor-following icy-blue sheen */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(${sheenSize}px circle at var(--mx, 50%) var(--my, 50%), color-mix(in oklch, var(--ploy-accent-primary) 38%, transparent), transparent 62%)`,
        }}
      />
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </a>
  );
}
