import MissionSection from "./Mission";
import Footer from "./footer";
import TeamResponsibilities from "./responsabilite";
import HeroSection2 from "./hero2";

export default function Home() {
  return (
      <main>
        <HeroSection2 />
        <MissionSection />
        <TeamResponsibilities />
        <Footer />
      </main>
  );
}
