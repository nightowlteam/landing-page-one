import Navbar from "../layout/navbar";
import HeroSection from "../sections/hero-section";
import AboutSection from "../sections/about-section";
import MissionStatementSection from "../sections/mission-statement-section";
import Footer from "../layout/footer";

export default function Page() {
  return (
    <>
      <div hidden className="hidden" />
      <Navbar />
      <main className="relative grow basis-[0%]">
        <HeroSection />
        <AboutSection />
        <MissionStatementSection />
      </main>
      <Footer />
      <div className="absolute" />
    </>
  );
}
