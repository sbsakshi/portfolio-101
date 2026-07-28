import { useRef } from "react";
import SkipLink from "./components/SkipLink";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import Hero from "./components/Hero/Hero";
import WorkIndex from "./components/Work/WorkIndex";
import ClosingCta from "./components/ClosingCta";
import PortalTransition from "./components/PortalTransition";

function App() {
  const heroRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLElement>(null);

  return (
    <>
      <SkipLink />
      {/* C1: SiteHeader is position:fixed and MUST stay a sibling of
          .portal-from. PortalTransition blurs the hero root, which creates
          a containing block — a fixed descendant would re-anchor to the
          hero mid-transition. See styles/portal-seam.css. */}
      <SiteHeader />

      <main id="main" tabIndex={-1}>
        <div className="portal-from" ref={heroRef}>
          <Hero
            baseImage="/images/base.png"
            flameImage="/images/flame.png"
            scrollTargetRef={heroRef}
          />
        </div>

        {/* Everything past the portal is "the other side": warmer ground,
            ember as ambient, rules exposed. .register-deep re-maps the
            semantic tokens only — no component needs a duplicate ruleset.
            See styles/base.css. */}
        <div className="register-deep">
          <WorkIndex ref={projectsRef} />
          <ClosingCta
            backgroundImage="/images/night-sky.jpg"
            mascotImage="/images/lama.png"
          />
        </div>
      </main>

      <PortalTransition from={heroRef} to={projectsRef} cell={24} />
      <SiteFooter />
    </>
  );
}

export default App;
