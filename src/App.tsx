import { useRef } from "react";
import HeroSpotlight from "./components/HeroSpotlight";
import FeaturedProjects from "./components/FeaturedProjects";
import ClosingCta from "./components/ClosingCta";
import PortalTransition from "./components/PortalTransition";

function App() {
  const heroRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLElement>(null);

  return (
    <>
      {/* .portal-from is the portal's pinned stage — see styles/portal-seam.css.
          It lives here, not inside HeroSpotlight, so rebuilding the hero
          cannot disturb the pin math. */}
      <div className="portal-from" ref={heroRef}>
        <HeroSpotlight
          baseImage="/images/base.png"
          flameImage="/images/flame.png"
          scrollTargetRef={heroRef}
        />
      </div>
      <FeaturedProjects containerRef={projectsRef} />
      <PortalTransition from={heroRef} to={projectsRef} cell={24} />
      {/* The two counter-tilted marquees are gone. Scrolling ribbons on a
          timer are a 2021 template cliché, and they were two more infinite
          loops. Rhythm now comes from the numbered work index and the
          portal itself. */}
      <ClosingCta backgroundImage="/images/night-sky.jpg" mascotImage="/images/lama.png" />
    </>
  );
}

export default App;
