import Navbar from "../layout/navbar";
import HeroSection from "../sections/hero-section";
import PlatformSection from "../sections/platform-section";
import TokenSection from "../sections/token-section";
import MissionStatementSection from "../sections/mission-statement-section";
import Footer from "../layout/footer";

/**
 * @ployComponent
 * @ployComponentId home-page
 * @ployComponentType page
 * @ployComponentPattern page
 * @ployComponentStatus stable
 * @ployComponentDescription Nightowl AI homepage composition (route /). Cinematic monochrome redesign anchored on the "Monochrome Machine Workforce" lookbook direction: Navbar, cinematic Hero, Platform narrative (product preview + night-city band + capability chapters), Token + Security section, closing Mission CTA, and static Footer.
 */
export default function Page() {
  return (
    <>
      <Navbar />
      <main className="relative bg-black">
        <HeroSection />
        <PlatformSection />
        <TokenSection />
        <MissionStatementSection />
      </main>
      <Footer />
    </>
  );
}
