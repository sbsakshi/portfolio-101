import { useRef } from "react";
import type { Ref } from "react";
import { mergeRefs } from "../lib/mergeRefs";
import { projects } from "../content";
import { useParallax } from "../lib/useParallax";
import "./FeaturedProjects.css";

/* Interim wiring only. This whole component is replaced by WorkIndex +
   ProjectRow in Phase 7; the edits here exist so the site stays honest in
   between — content comes from src/content and the four thumbnail 404s
   are gone. */
type Project = (typeof projects)[number];

const PROJECTS = projects;

function ExternalLinkIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M14 5H19V10M19 5L10 14M6 5H5V19H19V13"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RepoIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C7.5 2.8 6.4 3.1 6.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 5 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* The infinite bob (y:[0,-8,0], scale:[1,1.015,1], repeat: Infinity) is
   gone deliberately. Ambient looping motion is the clearest template tell,
   and it violates "animate 1-2 key elements per view maximum". Aliveness
   moves to hover and scroll reveal in Phase 7. */
function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="project-card">
      {/* A project without a thumbnail is a supported state, not a broken
          one — see the Project type. Phase 7 replaces this with PixelImage. */}
      {project.thumbnail ? (
        <img
          className="project-card-thumb"
          src={project.thumbnail}
          alt={project.thumbnailAlt ?? ""}
        />
      ) : (
        <div className="project-card-thumb project-card-thumb--empty" aria-hidden="true">
          {project.index}
        </div>
      )}
      <h3 className="project-card-title">{project.title}</h3>
      <p className="project-card-desc">{project.tagline}</p>
      {project.links.length > 0 && (
        <div className="project-card-links">
          {project.links.map((link) => (
            <a
              key={link.kind}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="project-card-link"
            >
              {link.kind === "repo" ? <RepoIcon /> : <ExternalLinkIcon />}
              {link.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

interface FeaturedProjectsProps {
  containerRef?: Ref<HTMLElement>;
}

export default function FeaturedProjects({ containerRef }: FeaturedProjectsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cloudRightRef = useRef<HTMLImageElement>(null);
  const cloudLeftRef = useRef<HTMLImageElement>(null);

  useParallax(cloudRightRef, { trigger: sectionRef, from: 0, to: -120 });
  useParallax(cloudLeftRef, { trigger: sectionRef, from: 0, to: 120 });

  /* The View More / View Less toggle is gone. There are four projects —
     paginating them was theater, and it was the only exit animation on the
     site, which is the one thing framer-motion did better than GSAP.
     Removing it is what makes dropping the dependency cheap. */

  return (
    <section
      className="featured-projects"
      id="projects"
      ref={mergeRefs(sectionRef, containerRef)}
    >
      <img
        ref={cloudRightRef}
        className="featured-cloud featured-cloud--right"
        src="/images/cloud1.png"
        alt=""
        aria-hidden="true"
      />
      <img
        ref={cloudLeftRef}
        className="featured-cloud featured-cloud--left"
        src="/images/cloud2.png"
        alt=""
        aria-hidden="true"
      />

      <div className="featured-heading">
        <div className="featured-heading-row">
          <img
            className="featured-heading-icon"
            src="/images/enchanted-book.png"
            alt=""
            aria-hidden="true"
          />
          <h2 className="featured-heading-title">Selected work</h2>
        </div>
        <p className="featured-heading-desc">
          Four things I built end to end, from the interface down to the
          database.
        </p>
      </div>

      <div className="featured-grid">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
