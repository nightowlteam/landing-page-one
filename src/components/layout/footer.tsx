/**
 * @ployComponent
 * @ployComponentId footer
 * @ployComponentType component
 * @ployComponentPattern footer
 * @ployComponentDescription Fixed bottom footer with company attribution and copyright notice
 */
export default function Footer() {
  return (
    <footer
      data-ploy-animation-fx-hint="parallax fade-in"
      className="fixed z-50 transition-[opacity,transform,translate,scale,rotate] duration-[0.4s] bottom-0 inset-x-0"
    >
      <div className="max-w-screen-xl mx-auto px-6 py-2">
        <div className="flex justify-between items-center">
          <div className="text-slate-400 leading-snug text-xs flex items-center">
            {"Built by the Nightowls at Nightowl AI Inc."}
          </div>
          <div className="text-slate-400 leading-snug text-xs">
            {"© 2026 Nightowl AI Inc. All rights reserved."}
          </div>
        </div>
      </div>
    </footer>
  );
}
