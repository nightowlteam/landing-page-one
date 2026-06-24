import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * @ployComponent
 * @ployComponentId keyword
 * @ployComponentType component
 * @ployComponentPattern text
 * @ployComponentStatus stable
 * @ployComponentDescription Inline emphasis wrapper that renders key word(s) in Sackers Gothic Heavy — an all-caps engraver face mapped to the `font-accent` token. Use inside headings to spotlight the single most important word/phrase; it brightens to silver (text-ploy-neutral-inverse-50) by default so it pops against gray headline tails. Caps-only by design (the font has no lowercase). Override color/spacing via className.
 */
export function Keyword({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "font-accent font-normal tracking-[0.04em] text-ploy-neutral-inverse-50",
        className,
      )}
    >
      {children}
    </span>
  );
}
