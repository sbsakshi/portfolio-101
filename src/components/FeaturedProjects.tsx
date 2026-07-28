import { useRef, useState } from "react";
import type { Ref } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import Shuffle from "./Shuffle";
import { mergeRefs } from "../lib/mergeRefs";
import "./FeaturedProjects.css";

interface Project {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  demoUrl: string;
  repoUrl: string;
}

const PROJECTS: Project[] = [
  {
    id: "nomad-table",
    title: "Nomad Table",
    description: "A portal-based fast travel network built with redstone logic.",
    thumbnail: "/images/projects/nomad-table.png",
    demoUrl: "#",
    repoUrl: "#",
  },
  {
    id: "cited-ai-seo",
    title: "Cited AI SEO",
    description: "A floating fortress rendered with custom voxel lighting.",
    thumbnail: "/images/projects/cited-ai-seo.png",
    demoUrl: "#",
    repoUrl: "#",
  },
  {
    id: "billing-saas",
    title: "Billing SaaS",
    description: "Procedural cave generation with ore-density biomes.",
    thumbnail: "/images/projects/billing-saas.png",
    demoUrl: "#",
    repoUrl: "#",
  },
  {
    id: "boardroom",
    title: "Boardroom",
    description: "An NPC trading economy simulation with dynamic pricing.",
    thumbnail: "/images/projects/boardroom.png",
    demoUrl: "#",
    repoUrl: "#",
  },
];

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

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      className="project-card"
      layout
      animate={{
        y: [0, -8, 0],
        scale: [1, 1.015, 1],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        repeatType: "mirror",
        ease: "easeInOut",
        delay: index * 0.3,
      }}
    >
      <img className="project-card-thumb" src={project.thumbnail} alt={project.title} />
      <h3 className="project-card-title">{project.title}</h3>
      <p className="project-card-desc">{project.description}</p>
      <div className="project-card-links">
        <a href={project.demoUrl} target="_blank" rel="noreferrer" className="project-card-link">
          <ExternalLinkIcon />
          Demo
        </a>
        <a href={project.repoUrl} target="_blank" rel="noreferrer" className="project-card-link">
          <RepoIcon />
          Code
        </a>
      </div>
    </motion.div>
  );
}

interface FeaturedProjectsProps {
  containerRef?: Ref<HTMLElement>;
}

export default function FeaturedProjects({ containerRef }: FeaturedProjectsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [expanded, setExpanded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const cloudRightY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const cloudLeftY = useTransform(scrollYProgress, [0, 1], [0, 120]);

  const visibleProjects = expanded ? PROJECTS : PROJECTS.slice(0, 2);
  const hiddenProjects = PROJECTS.slice(2);

  const handleToggle = () => {
    if (expanded) {
      sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      setExpanded(false);
    } else {
      setExpanded(true);
    }
  };

  return (
    <section
      className="featured-projects"
      id="projects"
      ref={mergeRefs(sectionRef, containerRef)}
    >
      <motion.img
        className="featured-cloud featured-cloud--right"
        src="/images/cloud1.png"
        alt=""
        aria-hidden="true"
        style={{ y: cloudRightY }}
      />
      <motion.img
        className="featured-cloud featured-cloud--left"
        src="/images/cloud2.png"
        alt=""
        aria-hidden="true"
        style={{ y: cloudLeftY }}
      />

      <div className="featured-heading">
        <div className="featured-heading-row">
          <img
            className="featured-heading-icon"
            src="/images/enchanted-book.png"
            alt=""
            aria-hidden="true"
          />
          <Shuffle
            text="Featured Projects"
            tag="h2"
            className="featured-heading-title"
            shuffleDirection="right"
            duration={0.35}
            animationMode="evenodd"
            shuffleTimes={1}
            ease="power3.out"
            stagger={0.03}
            threshold={0.2}
            triggerOnce={true}
            triggerOnHover={true}
          />
        </div>
        <p className="featured-heading-desc">
          A collection of builds and experiments crafted block by block, from
          redstone contraptions to full procedural worlds.
        </p>
      </div>

      <div className="featured-grid">
        {visibleProjects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div className="featured-grid featured-grid--expanded">
            {hiddenProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.12,
                  ease: "easeOut",
                }}
              >
                <ProjectCard project={project} index={index + 2} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <button type="button" className="featured-toggle" onClick={handleToggle}>
        {expanded ? "View Less" : "View More"}
      </button>
    </section>
  );
}
