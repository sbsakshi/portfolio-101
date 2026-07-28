import { site, activeSocials } from "../content";
import "./SiteFooter.css";

/* A colophon, not a link farm. Almost nobody ships one, and saying how the
   thing was made signals craft better than another row of social icons. */
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <hr className="seam" />

      <div className="site-footer__inner">
        <div className="site-footer__col">
          <p className="label">Colophon</p>
          <p className="site-footer__note">
            Set in Archivo and Space Mono. Built with React, Vite and GSAP.
          </p>
          <p className="site-footer__note">
            The transition between the first two sections is a pixel-grid
            dissolve drawn on a 2D canvas, scrubbed by scroll position.
          </p>
        </div>

        <div className="site-footer__col">
          <p className="label">Elsewhere</p>
          <ul className="site-footer__links">
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            {activeSocials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer noopener">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="site-footer__base label">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <span>{site.location}</span>
      </p>
    </footer>
  );
}
