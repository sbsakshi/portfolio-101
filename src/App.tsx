import { useRef } from "react";
import HeroSpotlight from "./components/HeroSpotlight";
import Marquee from "./components/Marquee";
import FeaturedProjects from "./components/FeaturedProjects";
import ClosingCta from "./components/ClosingCta";
import PortalTransition from "./components/PortalTransition";

function App() {
  const heroRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLElement>(null);

  return (
    <>
      <HeroSpotlight
        baseImage="/images/base.png"
        flameImage="/images/flame.png"
        containerRef={heroRef}
      />
      <FeaturedProjects containerRef={projectsRef} />
      <PortalTransition from={heroRef} to={projectsRef} cell={24} />
      <Marquee keywords={["BUILD", "EXPLORE", "SURVIVE", "CRAFT"]} direction="left" />
      <Marquee keywords={["BUILD", "EXPLORE", "SURVIVE", "CRAFT"]} direction="right" />
      <ClosingCta backgroundImage="/images/night-sky.jpg" mascotImage="/images/lama.png" />
    </>
  );
}

export default App;
