import type { Project } from "../../content";
import PixelImage from "../PixelImage";

interface ProjectRowProps {
  project: Project;
  onEnter: (slug: string) => void;
  onLeave: () => void;
}

/* One <a> per row with a full-bleed ::after overlay, so the whole row is
   the click target without nesting interactives inside a link. The repo
   link sits above that overlay with its own z-index. */
export default function ProjectRow({
  project,
  onEnter,
  onLeave,
}: ProjectRowProps) {
  const repo = project.links.find((l) => l.kind === "repo");
  const demo = project.links.find((l) => l.kind === "demo");
  const href = repo?.href ?? demo?.href;

  const Row = href ? "a" : "div";

  return (
    <li
      className="work-row"
      onMouseEnter={() => onEnter(project.slug)}
      onMouseLeave={onLeave}
      onFocus={() => onEnter(project.slug)}
      onBlur={onLeave}
    >
      <Row
        {...(href
          ? { href, target: "_blank", rel: "noreferrer noopener" }
          : {})}
        className="work-row__link"
      >
        <span className="work-row__index" aria-hidden="true">
          {project.index}
        </span>

        <span className="work-row__body">
          <span className="work-row__title">{project.title}</span>
          <span className="work-row__tagline">{project.tagline}</span>
        </span>

        <span className="work-row__meta" aria-hidden="true">
          <span>{project.year}</span>
          <span className="work-row__dot">·</span>
          <span>{project.role}</span>
        </span>

        {project.status === "wip" && (
          <span className="work-row__status">WIP</span>
        )}

        {href && (
          <span className="visually-hidden">
            , opens the {repo ? "repository" : "live site"}
          </span>
        )}
      </Row>

      {/* Mobile card face. The desktop row has no thumbnail slot at all,
          which is why a project without an image still reads as complete. */}
      <div className="work-row__card" aria-hidden="true">
        <PixelImage
          src={project.thumbnail}
          alt={project.thumbnailAlt ?? ""}
          caption={project.index}
        />
      </div>

      <span className="work-row__rule" aria-hidden="true" />
    </li>
  );
}
