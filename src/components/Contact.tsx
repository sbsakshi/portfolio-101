import SectionHeader from "./SectionHeader";
import { site, activeSocials } from "../content";
import "./Contact.css";

/* No contact form. Forms on portfolios are generic and almost never used;
   a real address someone can copy is more useful than a POST endpoint
   nobody wired up.

   The background is CSS-only — a radial violet glow plus a dither
   overlay. It replaces night-sky.jpg, which was 7.9 MB and roughly 90% of
   the site's asset weight. The best image optimisation is not shipping
   the image. */
export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact__glow" aria-hidden="true" />
      <div className="contact__dither" aria-hidden="true" />

      <div className="contact__inner">
        <SectionHeader
          index="07"
          label="Contact"
          heading="Have something to build?"
        />

        <p className="contact__status">
          <span
            className={`contact__dot ${site.availability.open ? "is-open" : ""}`}
            aria-hidden="true"
          />
          {site.availability.from
            ? `Available from ${site.availability.from}`
            : site.availability.label}
        </p>

        <a className="contact__email" href={`mailto:${site.email}`}>
          {site.email}
        </a>

        <p className="contact__note">
          Tell me what the problem is and roughly when you need it solved.
        </p>

        {activeSocials.length > 0 && (
          <ul className="contact__socials">
            {activeSocials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer noopener">
                  {s.label}
                  {s.handle && (
                    <span className="contact__handle"> / {s.handle}</span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
