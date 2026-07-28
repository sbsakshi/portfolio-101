import SectionHeader from "./SectionHeader";
import PixelImage from "./PixelImage";
import { about } from "../content";
import "./About.css";

/* A spec sheet, not a bio. The WEAK AT row is load-bearing: a stated limit
   is the fastest way to not read as generated, and almost nobody ships
   one. It is styled to draw the eye rather than hide. */
export default function About() {
  return (
    <section className="about" id="about">
      <div className="about__inner">
        <SectionHeader index="06" label="About" heading="The short version." />

        <div className="about__grid">
          <div className="about__prose">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>

          <div className="about__side">
            {about.portrait && (
              <div className="about__portrait">
                {/* Deliberately low-res and pixelated — the pixel motif as
                    texture, not as theme. */}
                <PixelImage
                  src={about.portrait.src}
                  alt={about.portrait.alt}
                />
              </div>
            )}

            <dl className="about__spec">
              {about.spec.map((row) => (
                <div
                  className={`about__spec-row ${
                    row.key.toLowerCase() === "weak at"
                      ? "about__spec-row--weak"
                      : ""
                  }`}
                  key={row.key}
                >
                  <dt className="about__spec-key label">{row.key}</dt>
                  <dd className="about__spec-value">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
