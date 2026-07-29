import { forwardRef, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeader from "../SectionHeader";
import ProjectRow from "./ProjectRow";
import PixelImage from "../PixelImage";
import { projects } from "../../content";
import { REVEAL } from "../../lib/motion";
import { usePointerFine } from "../../lib/useReducedMotion";
import "./WorkIndex.css";

/* C3 — this section is the portal's `to`. For the whole transition it is
   promoted to position:fixed; inset:0, i.e. a 100vh box outside document
   flow. So its first viewport must be self-contained: no sticky children,
   no 100vh internals, nothing that reads document scroll for its initial
   state. The header plus five rows fit one viewport by design.

   C2 — PortalTransition writes and clears inline transform/filter on this
   root every frame. Never tween the root; only its children. */

const WorkIndex = forwardRef<HTMLElement>(function WorkIndex(_props, ref) {
  const listRef = useRef<HTMLOListElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const pointerFine = usePointerFine();

  // Scroll reveal for the rows. Five items, inside the <=8 stagger budget.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const rows = gsap.utils.toArray<HTMLElement>(".work-row", list);
      gsap.set(rows, { opacity: 0, y: REVEAL.y });

      const batch = ScrollTrigger.batch(rows, {
        start: REVEAL.start,
        once: true,
        onEnter: (targets) =>
          gsap.to(targets, {
            opacity: 1,
            y: 0,
            duration: REVEAL.duration,
            ease: REVEAL.ease,
            stagger: REVEAL.stagger,
          }),
      });

      return () => {
        batch.forEach((t) => t.kill());
        gsap.set(rows, { clearProps: "opacity,transform" });
      };
    });

    return () => mm.revert();
  }, []);

  /* Cursor-following preview. quickTo gives one reusable setter per
     property rather than allocating a tween on every pointermove. */
  useEffect(() => {
    if (!pointerFine) return;
    const preview = previewRef.current;
    if (!preview) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const xTo = gsap.quickTo(preview, "x", { duration: 0.4, ease: "power3" });
      const yTo = gsap.quickTo(preview, "y", { duration: 0.4, ease: "power3" });

      const onMove = (e: PointerEvent) => {
        xTo(e.clientX);
        yTo(e.clientY);
      };

      window.addEventListener("pointermove", onMove, { passive: true });
      return () => window.removeEventListener("pointermove", onMove);
    });

    return () => mm.revert();
  }, [pointerFine]);

  const activeProject = projects.find((p) => p.slug === active);

  return (
    <section className="work" id="work" ref={ref}>
      <div className="work__inner">
        <SectionHeader
          index="02"
          label="Work"
          heading="Five things I built end to end."
          lead="Schema and access rules underneath, jobs in the middle, the interface people actually touch on top."
        />

        <ol className="work__list" ref={listRef}>
          {projects.map((project) => (
            <ProjectRow
              key={project.slug}
              project={project}
              onEnter={setActive}
              onLeave={() => setActive(null)}
            />
          ))}
        </ol>
      </div>

      {/* Only rendered for a real mouse. A project with no thumbnail simply
          shows no preview — the row is still complete without it.

          Portalled to <body>: PortalTransition applies transform/filter to
          this section's root while it's the scroll-pinned `to` target, and
          a transformed ancestor becomes the containing block for a
          position:fixed child — which would decouple it from the actual
          viewport-relative cursor position. */}
      {pointerFine &&
        createPortal(
          <div
            className={`work__preview ${
              activeProject?.thumbnail ? "is-visible" : ""
            }`}
            ref={previewRef}
            aria-hidden="true"
          >
            {activeProject?.thumbnail && (
              <PixelImage
                src={activeProject.thumbnail}
                alt=""
                caption={activeProject.index}
              />
            )}
          </div>,
          document.body,
        )}
    </section>
  );
});

export default WorkIndex;
