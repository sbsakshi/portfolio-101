import { useRef } from "react";
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import SkipLink from "./components/SkipLink";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import Hero from "./components/Hero/Hero";
import WorkIndex from "./components/Work/WorkIndex";
import Approach from "./components/Approach";
import Stack from "./components/Stack";
import Track from "./components/Track";
import About from "./components/About";
import Contact from "./components/Contact";
import PortalTransition from "./components/PortalTransition";

/* AVIF, matching what <picture> actually resolves to for most visitors —
   preloading the PNG here would gate the page on a 197 KB file nobody
   downloads. Browsers without AVIF still decode these fine as a warm-up
   miss; the 4s timeout covers the worst case. */
const HERO_IMAGES = ["/images/base.avif", "/images/flame.avif"] as const;

function App() {
  const heroRef = useRef<HTMLDivElement>(null);
  const workRef = useRef<HTMLElement>(null);

  return (
    <>
      {/* Renders nothing under reduced motion, and dismisses itself after
          4s regardless so a stalled image cannot trap the page. */}
      <Preloader images={HERO_IMAGES} />
      {/* Mounts only for (pointer: fine) AND no-preference motion. */}
      <CustomCursor />

      <SkipLink />
      {/* C1: SiteHeader is position:fixed and MUST stay a sibling of
          .portal-from. PortalTransition blurs the hero root, which creates
          a containing block — a fixed descendant would re-anchor to the
          hero mid-transition. See styles/portal-seam.css. */}
      <SiteHeader />

      <main id="main" tabIndex={-1}>
        {/* Above the portal: the finished surface. Cool, airy, one viewport. */}
        <div className="portal-from" ref={heroRef}>
          <Hero
            baseImage="/images/base.png"
            flameImage="/images/flame.png"
            scrollTargetRef={heroRef}
          />
        </div>

        {/* Past the portal: the other side — the working method. Warmer
            ground, ember as ambient, rules exposed. .register-deep re-maps
            the semantic tokens only; no component needs a duplicate
            ruleset. See styles/base.css. */}
        <div className="register-deep">
          <WorkIndex ref={workRef} />
          <Approach />
          <Stack />
          <Track />
          <About />
          <Contact />
        </div>
      </main>

      {/* `to` points at the WorkIndex root, not the register wrapper —
          C2/C3 apply to the element the portal actually warps. */}
      <PortalTransition from={heroRef} to={workRef} cell={24} />

      <SiteFooter />
    </>
  );
}

export default App;
