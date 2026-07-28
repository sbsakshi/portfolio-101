import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import MagicCard from "./MagicCard";
import "./ClosingCta.css";

interface ContactLink {
  label: string;
  href: string;
}

const contactLinks: ContactLink[] = [
  { label: "Email", href: "mailto:hello@example.com" },
  { label: "LinkedIn", href: "https://linkedin.com/in/example" },
  { label: "GitHub", href: "https://github.com/example" },
  { label: "Instagram", href: "https://instagram.com/example" },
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
          <p className="closing-cta-eyebrow">Get in touch</p>
          <h2 className="closing-cta-headline">Let&rsquo;s build something great together.</h2>
          <p className="closing-cta-copy">
            Open to freelance work, collaborations, and full-time opportunities.
            Reach out through any of the channels below and I&rsquo;ll get back to
            you soon.
          </p>

          <ul className="closing-cta-links">
            {contactLinks.map((link, index) => (
              <li key={link.label} className="closing-cta-links-item">
                <a href={link.href} target="_blank" rel="noreferrer">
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
