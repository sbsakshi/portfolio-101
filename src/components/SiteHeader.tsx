import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { site } from "../content";
import { DUR, EASE } from "../lib/motion";
import "./SiteHeader.css";

/* C1 — CRITICAL PLACEMENT CONSTRAINT.

   This element is position:fixed and MUST be rendered as a sibling of
   .portal-from, never inside it. PortalTransition's applyWarp sets
   `filter: blur()` on the hero root during the transition, and a non-none
   filter creates a containing block — a fixed descendant would re-anchor
   to the hero and visibly detach mid-scroll. See styles/portal-seam.css. */

function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 8H20M4 16H20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export default function SiteHeader() {
  const headerRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  const nav = site.resumeUrl
    ? [...site.nav, { label: "Resume", href: site.resumeUrl }]
    : site.nav;

  // Read inside the ScrollTrigger callback without re-creating the trigger.
  const panelOpenRef = useRef(false);
  useEffect(() => {
    panelOpenRef.current = open;
  }, [open]);

  /* Hide on scroll down, reveal on scroll up. One quickTo setter, no
     per-frame tween allocation. */
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const yTo = gsap.quickTo(el, "yPercent", {
        duration: DUR.base,
        ease: EASE.out,
      });
      const st = ScrollTrigger.create({
        start: "top -80",
        end: 99999,
        onUpdate: (self) => {
          // Never hide the header while the menu is open.
          yTo(self.direction === 1 && !panelOpenRef.current ? -100 : 0);
        },
      });
      return () => {
        st.kill();
        gsap.set(el, { clearProps: "transform" });
      };
    });

    return () => mm.revert();
  }, []);

  /* Keep the closed panel out of the tab order entirely. The old hero menu
     used pointer-events:none, which hides it from the mouse but leaves
     every link tabbable — a real keyboard bug. */
  useEffect(() => {
    const panel = panelRef.current;
    if (panel) panel.inert = !open;
  }, [open]);

  /* Escape closes and returns focus to the toggle; focus is trapped while
     open and body scroll is locked. The old hero menu did none of this. */
  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    if (!panel) return;

    const focusables = panel.querySelectorAll<HTMLElement>("a[href], button");
    focusables[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <header className="site-header" ref={headerRef}>
      <a className="site-header__mark" href="#top" aria-label={`${site.name}, home`}>
        {site.shortName}
      </a>

      <nav className="site-header__nav" aria-label="Primary">
        <ul className="site-header__list">
          {nav.map((item) => (
            <li key={item.href}>
              <a className="site-header__link" href={item.href}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <button
        type="button"
        ref={toggleRef}
        className="site-header__toggle"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>

      {/* `inert` is set imperatively in the effect above — React 18's types
          predate the attribute, and el.inert is the real DOM property. */}
      <div
        id="site-menu"
        ref={panelRef}
        className={`site-header__panel ${open ? "is-open" : ""}`}
      >
        <ul>
          {nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a className="site-header__panel-email" href={`mailto:${site.email}`}>
          {site.email}
        </a>
      </div>
    </header>
  );
}
