/**
 * @ployComponent
 * @ployComponentId nightowl-wordmark
 * @ployComponentType component
 * @ployComponentPattern logo
 * @ployComponentStatus stable
 * @ployComponentDescription Inline, interactive NIGHTOWLAI wordmark SVG (12 letter/owl paths). White at rest. Proximity-based hover: as the cursor moves anywhere over the wordmark, each glyph within a radius of the pointer lights up — NIGHTOWL + owl glyphs in neon cyan (#47FFFF), the trailing AI glyphs in neon magenta (#FC0199) — each with a layered drop-shadow glow. Sweeping across the whole mark lights all of it. Glow lingers and fades out slowly (~700ms) after the pointer moves on, rather than snapping off. Used in the navbar in place of the static img wordmark. Pass className to size it (e.g. h-5 w-auto overflow-visible).
 */
import { useLayoutEffect, useRef, useState } from "react";

interface NightowlWordmarkProps {
  className?: string;
}

// Path data in render order. Glyphs: N I G H T O(owl) W L | A I | owl-eye, owl-eye
const PATHS = [
  "M30.92121,36.8672h-3.69535c-.30554,0-.59433-.13959-.78415-.37902L6.91763,11.86074c-.58901-.74297-1.78481-.32647-1.78481.62165v23.38415c0,.55265-.44801,1.00067-1.00067,1.00067H1.00067c-.55265,0-1.00067-.44801-1.00067-1.00067V2.05537c0-.55265.44801-1.00067,1.00067-1.00067h3.59966c.30664,0,.59636.14059.7861.38148l19.47525,24.7251c.58765.74606,1.78676.33052,1.78676-.61919V2.05537c0-.55265.44801-1.00067,1.00067-1.00067h3.2721c.55265,0,1.00067.44801,1.00067,1.00067v33.81116c0,.55265-.44801,1.00067-1.00067,1.00067Z",
  "M49.97589,36.8672h-3.13148c-.55265,0-1.00067-.44801-1.00067-1.00067V2.05537c0-.55265.44801-1.00067,1.00067-1.00067h3.13148c.55265,0,1.00067.44801,1.00067,1.00067v33.81116c0,.55265-.44801,1.00067-1.00067,1.00067Z",
  "M98.06251,26.83595c0,1.6875-.46484,3.21484-1.39453,4.58203s-2.14453,2.51563-3.64453,3.44531-3.0625,1.61328-4.6875,2.05078c-1.92188.54688-4.05469.82031-6.39844.82031-3.5625,0-6.84766-.80469-9.85547-2.41406s-5.38672-3.84766-7.13672-6.71484-2.625-6.09766-2.625-9.69141c0-3.57812.88672-6.79297,2.66016-9.64453s4.17188-5.07031,7.19531-6.65625S78.48439.23439,82.03126.23439c1.67188,0,3.21094.14062,4.61719.42188s2.69141.68359,3.85547,1.20703,2.3125,1.19922,3.44531,2.02734c.82751.60494,1.64042,1.28074,2.43875,2.02743.48881.45719.52009,1.22223.05294,1.70152l-2.06819,2.1219c-.39105.40121-1.02764.38735-1.42273-.00988-1.41867-1.42637-2.87465-2.471-4.36795-3.13394-1.74219-.77344-3.82422-1.16016-6.24609-1.16016-2.03125,0-3.9375.30469-5.71875.91406s-3.36719,1.50391-4.75781,2.68359-2.48047,2.62109-3.26953,4.32422-1.18359,3.57031-1.18359,5.60156c0,2.73438.66797,5.12891,2.00391,7.18359s3.14062,3.62891,5.41406,4.72266,4.74609,1.64062,7.41797,1.64062c1.39062,0,2.76562-.16406,4.125-.49219,1.01562-.26562,2.01562-.64062,3-1.125s1.82422-1.09766,2.51953-1.83984,1.04297-1.58984,1.04297-2.54297v-3.03058c0-.55265-.44801-1.00067-1.00067-1.00067h-9.36585c-.55265,0-1.00067-.44801-1.00067-1.00067v-3.20179c0-.55265.44801-1.00067,1.00067-1.00067h14.31852c.65215,0,1.18081.52867,1.18081,1.18081v8.38169Z",
  "M139.13502,36.8672h-3.23094c-.55108,0-.99781-.44673-.99781-.99781v-14.03563c0-.55108-.44673-.99781-.99781-.99781h-19.07469c-.55108,0-.99781.44673-.99781.99781v14.03563c0,.55108-.44673.99781-.99781.99781h-3.20751c-.55108,0-.99781-.44673-.99781-.99781V2.05251c0-.55108.44673-.99781.99781-.99781h3.20751c.55108,0,.99781.44673.99781.99781v12.51219c0,.55108.44673.99781.99781.99781h19.07469c.55108,0,.99781-.44673.99781-.99781V2.05251c0-.55108.44673-.99781.99781-.99781h3.23094c.55108,0,.99781.44673.99781.99781v33.81688c0,.55108-.44673.99781-.99781.99781Z",
  "M185.22213,6.28127h-14.50673c-.30449,0-.55132.24684-.55132.55132v29.48329c0,.30449-.24684.55132-.55132.55132h-3.98329c-.30449,0-.55132-.24684-.55132-.55132V6.83259c0-.30449-.24684-.55132-.55132-.55132h-14.67079c-.30449,0-.55132-.24684-.55132-.55132V1.60603c0-.30449.24684-.55132.55132-.55132h35.3661c.30449,0,.55132.24684.55132.55132v4.12392c0,.30449-.24684.55132-.55132.55132Z",
  "M229.28753,19.00783c0,2.5625-.50114,5-1.50341,7.31251s-2.38327,4.32032-4.14298,6.02344c-2.09041,2.02319-4.55871,3.51167-7.4049,4.46547-1.54947.51925-3.16934.82181-4.79832.89998-3.88082.18623-7.41045-.66085-10.58891-2.54123-2.89205-1.71094-5.16438-4.03516-6.81698-6.97266s-2.4789-6.18751-2.4789-9.75001c0-3.42188.86838-6.54297,2.60514-9.36329,1.73676-2.82031,4.05499-5.03907,6.9547-6.65626,2.8997-1.61719,6.00981-2.42578,9.33031-2.42578,3.74994,0,7.19221,1.01866,10.32681,3.05598,1.96923,1.27989,3.6941,2.94401,5.04742,4.88613,2.31334,3.31982,3.47001,7.00839,3.47001,11.06572ZM224.21496,18.72658c0-2.5625-.62355-4.86719-1.87065-6.91407-1.2471-2.04688-2.92648-3.64844-5.03814-4.80469s-4.41459-1.73438-6.90879-1.73438c-2.55541,0-4.88895.58594-7.0006,1.75781s-3.77574,2.8125-4.99223,4.92188-1.82475,4.47657-1.82475,7.10157c0,2.5.63885,4.77735,1.91656,6.83204s2.98769,3.66407,5.12995,4.82813,4.41459,1.7461,6.81698,1.7461c1.86683,0,3.63037-.34375,5.29062-1.03125s3.13688-1.66797,4.42989-2.94141,2.29145-2.73828,2.99534-4.39454,1.05583-3.44532,1.05583-5.36719Z",
  "M280.97737,2.34245l-10.11221,33.81063c-.12675.42378-.51663.71412-.95896.71412h-3.86891c-.4459,0-.83803-.29496-.96168-.72337l-6.12476-21.22072c-.27974-.96923-1.65533-.96275-1.92593.00907l-5.90377,21.20258c-.12055.43293-.51485.73244-.96425.73244h-4.14275c-.44233,0-.83222-.29034-.95896-.71412l-10.11221-33.81063c-.19202-.64204.28883-1.28774.95896-1.28774h3.28093c.44079,0,.8297.28836.95776.71014l6.8453,22.54571c.29117.95899,1.65467.94234,1.92234-.02347l6.23531-22.49876c.12014-.43351.51473-.73361.96458-.73361h3.56793c.44772,0,.84098.29732.96303.72809l6.37892,22.51501c.27307.96382,1.63581.97325,1.92219.0133l6.72468-22.5416c.12652-.42412.51657-.71479.95916-.71479h3.39435c.67014,0,1.15098.64571.95896,1.28774Z",
  "M322.08033,36.8672h-31.04501c-.5528,0-1.00093-.44813-1.00093-1.00093V2.05564c0-.5528.44813-1.00093,1.00093-1.00093h3.24813c.5528,0,1.00093.44813,1.00093,1.00093v28.58407c0,.5528.44813,1.00093,1.00093,1.00093h25.79501c.5528,0,1.00093.44813,1.00093,1.00093v3.2247c0,.5528-.44813,1.00093-1.00093,1.00093Z",
  "M355.98515,36.8672h-3.66057c-.39698,0-.65872-.05643-.81853-.41983l-4.41743-9.53669c-.24771-.61927-.76665-.78378-1.23921-.7157l-15.72746-.15287c-.55066,0-.63598.67717-.8652,1.17785l-4.17271,9.10356c-.24771.41983-.54876.54368-.94028.54368h-3.45106c-.72805,0-1.21254-.75257-.91113-1.4153l15.35521-33.76376c.16246-.35723.5187-.58656.91113-.58656h4.47302c.39441,0,.75205.23162.91338.59153l15.46423,33.76376c.29683.66222-.18768,1.41034-.91338,1.41034ZM343.68842,19.53488l-4.58473-10.07882c-.35571-.78198-1.46648-.78198-1.8222,0l-4.58473,10.07882c-.29543.64946.17934,1.38702.89284,1.38702h9.20597c.7135,0,1.18827-.73755.89284-1.38702Z",
  "M369.30103,36.8672h-3.13095c-.5528,0-1.00093-.44813-1.00093-1.00093V2.05564c0-.5528.44813-1.00093,1.00093-1.00093h3.13095c.5528,0,1.00093.44813,1.00093,1.00093v33.81063c0,.5528-.44813,1.00093-1.00093,1.00093Z",
  "M210.48405,24.29338l-1.47596-.26025c-.58522-.10319-.9568-.69048-.79801-1.26313.72489-2.61422,2.35651-4.94399,4.58755-6.50544,2.23102-1.5618,4.97835-2.29851,7.68209-2.08585.59244.0466,1.01726.59666.91407,1.18191l-.26024,1.47591c-.08734.4953-.52824.85717-1.03006.82361-1.86766-.12489-3.7582.39337-5.29863,1.47163-1.53953,1.07799-2.67313,2.67752-3.19456,4.47535-.1401.48304-.63094.7736-1.12625.68626Z",
  "M211.8762,24.02967l-1.47591.26024c-.4953.08733-.98612-.20321-1.12623-.68623-.5214-1.79747-1.65512-3.39705-3.19559-4.4757-1.53959-1.0784-3.4303-1.59626-5.298-1.47127-.50185.03358-.94279-.32828-1.03013-.82361l-.26024-1.47591c-.10319-.58524.32162-1.13528.91405-1.1819,2.70439-.21283,5.45138.52395,7.68163,2.08596,2.23108,1.56222,3.86342,3.89181,4.58842,6.5052.15887.57266-.21273,1.16002-.79799,1.26321Z",
];

// Trailing "AI" glyphs glow magenta; everything else (NIGHTOWL + owl eyes) glows cyan.
const MAGENTA_INDICES = new Set([8, 9]);

// How close (in SVG viewBox units) the pointer must be to a glyph's center to light it.
// The viewBox is 370 wide, so this is generous — a sweep across the mark lights all of it.
const LIGHT_RADIUS = 78;

function glyphColor(i: number): string {
  return MAGENTA_INDICES.has(i) ? "#FC0199" : "#47FFFF";
}

function glowFilter(color: string): string {
  return `drop-shadow(0 0 4px ${color}) drop-shadow(0 0 12px ${color})`;
}

export default function NightowlWordmark({ className }: NightowlWordmarkProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pathRefs = useRef<Array<SVGPathElement | null>>([]);
  const centersRef = useRef<Array<{ x: number; y: number }>>([]);
  const [lit, setLit] = useState<boolean[]>(() => PATHS.map(() => false));
  // Whether the filter transition is currently mounted for a glyph. True while a glyph is
  // lit or fading out; cleared on transition-end. At rest it's false so NO `filter`
  // transition is declared — which stops Chrome from pre-promoting the path into a GPU
  // layer that it rasterizes at 1x and upscales (the cause of the blurry O/W on HiDPI
  // Chrome). Safari never pre-promotes, which is why it always looked sharp.
  const [glowing, setGlowing] = useState<boolean[]>(() => PATHS.map(() => false));

  // Measure each glyph's center in viewBox coordinates once mounted.
  useLayoutEffect(() => {
    centersRef.current = pathRefs.current.map((p) => {
      if (!p) return { x: 0, y: 0 };
      const b = p.getBBox();
      return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
    });
  }, []);

  function handlePointerMove(e: React.PointerEvent<SVGSVGElement>) {
    const svg = svgRef.current;
    if (!svg) return;
    const ctm = svg.getScreenCTM();
    if (!ctm) return;
    // Map the cursor from screen space into viewBox space.
    const px = (e.clientX - ctm.e) / ctm.a;
    const py = (e.clientY - ctm.f) / ctm.d;

    setLit((prev) => {
      let changed = false;
      const next = prev.slice();
      for (let i = 0; i < centersRef.current.length; i++) {
        const c = centersRef.current[i];
        const dx = c.x - px;
        const dy = c.y - py;
        const within = dx * dx + dy * dy <= LIGHT_RADIUS * LIGHT_RADIUS;
        // Light glyphs within range. Glyphs already lit stay lit until pointer leaves —
        // the slow CSS transition handles the lingering fade-out then.
        if (within && !next[i]) {
          next[i] = true;
          changed = true;
        }
      }
      return changed ? next : prev;
    });
    // Mount the filter transition for any glyph that's about to light.
    setGlowing((prev) => {
      let changed = false;
      const next = prev.slice();
      for (let i = 0; i < centersRef.current.length; i++) {
        const c = centersRef.current[i];
        const dx = c.x - px;
        const dy = c.y - py;
        if (dx * dx + dy * dy <= LIGHT_RADIUS * LIGHT_RADIUS && !next[i]) {
          next[i] = true;
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }

  function handlePointerLeave() {
    setLit((prev) => (prev.some(Boolean) ? prev.map(() => false) : prev));
  }

  // After a glyph finishes fading out, drop its filter transition so the path returns to a
  // plain, un-composited vector — crisp again, matching Safari.
  function handleTransitionEnd(
    e: React.TransitionEvent<SVGPathElement>,
    i: number,
  ) {
    if (e.propertyName !== "filter") return;
    setGlowing((prev) => {
      if (lit[i] || !prev[i]) return prev;
      const next = prev.slice();
      next[i] = false;
      return next;
    });
  }

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 370.30197 37.7344"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Nightowl AI"
      shapeRendering="geometricPrecision"
      className={className}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {PATHS.map((d, i) => {
        const color = glyphColor(i);
        const isLit = lit[i];
        return (
          <path
            key={i}
            ref={(el) => {
              pathRefs.current[i] = el;
            }}
            d={d}
            onTransitionEnd={(e) => handleTransitionEnd(e, i)}
            style={{
              fill: isLit ? color : "#ffffff",
              filter: isLit ? glowFilter(color) : "none",
              // Filter transition is mounted only while lit/fading (glowing[i]). At rest only
              // `fill` transitions — fill changes don't create a compositing layer — so the
              // path stays crisp live vector on Chrome. The ~700ms lingering glow fade is
              // unchanged: it runs while glowing[i] is true, then self-clears on end.
              transition: glowing[i]
                ? "fill 700ms ease-out, filter 700ms ease-out"
                : "fill 700ms ease-out",
            }}
          />
        );
      })}
    </svg>
  );
}
