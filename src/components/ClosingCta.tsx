import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import MagicCard from "./MagicCard";
import { site, activeSocials } from "../content";
import "./ClosingCta.css";

/* Email is always real and always first. Socials only appear once they
   have an href in src/content/site.ts — the old example.com placeholders
   were dead links pretending to be real. Replaced by Contact in Phase 8. */
const contactLinks = [
  { label: site.email, href: `mailto:${site.email}` },
  ...activeSocials.map((s) => ({ label: s.label, href: s.href })),
];

interface ClosingCtaProps {
  backgroundImage: string;
  mascotImage: string;
}

export default function ClosingCta({ backgroundImage, mascotImage }: ClosingCtaProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section className="closing-cta" id="contact" ref={sectionRef}>
      <motion.div
        className="closing-cta-bg"
        style={{ backgroundImage: `url(${backgroundImage})`, y: bgY }}
        aria-hidden="true"
      />
      <div className="closing-cta-fade" aria-hidden="true" />

      <div className="closing-cta-card-wrap">
        <img
          src={mascotImage}
          alt=""
          aria-hidden="true"
          className="closing-cta-mascot"
        />

        <MagicCard className="closing-cta-card">
          <p className="closing-cta-eyebrow">{site.availability.label}</p>
          <h2 className="closing-cta-headline">Have something to build?</h2>
          <p className="closing-cta-copy">
            Email is the fastest way to reach me. Tell me what the problem is
            and roughly when you need it solved.
          </p>

          <ul className="closing-cta-links">
            {contactLinks.map((link, index) => (
              <li key={link.label} className="closing-cta-links-item">
                <a
                  href={link.href}
                  target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noreferrer"
                >
                  {link.label}
                </a>
                {index < contactLinks.length - 1 && (
                  <span className="closing-cta-dot" aria-hidden="true" />
                )}
              </li>
            ))}
          </ul>
        </MagicCard>
      </div>
    </section>
  );
}
