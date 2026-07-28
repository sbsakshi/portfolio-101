/* Content shapes. Copy lives in src/content/*, never inside components.

   Two deliberate optionality decisions encode the old 404 bugs out of
   existence at the type level:

     thumbnail?: string        — a project with no image is a SUPPORTED
                                 state, not a broken one. Consumers must
                                 branch, so a missing file can never 404.
     resumeUrl: string | null  — null means the link is not rendered at
                                 all, rather than pointing at a file that
                                 does not exist.                        */

export type ProjectStatus = "live" | "wip" | "archived" | "private";
export type LinkKind = "demo" | "repo" | "case-study" | "writeup";

export interface ProjectLink {
  kind: LinkKind;
  label: string;
  href: string;
}

export interface Project {
  /** Stable id: anchor target and the expected thumbnail filename. */
  slug: string;
  /** Authored, not derived from array position — reordering is deliberate. */
  index: string;
  title: string;
  /** One line, <= 90 chars. This is what the work row shows. */
  tagline: string;
  /** 2-3 sentences, for the expanded/mobile view. */
  summary: string;
  year: string;
  role: string;
  /** Mono chips. Max 5 — more reads as a wall of logos. */
  stack: readonly string[];
  status: ProjectStatus;
  thumbnail?: string;
  thumbnailAlt?: string;
  links: readonly ProjectLink[];
  featured: boolean;
}

export interface Social {
  label: string;
  handle: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteContent {
  name: string;
  /** The logo mark. Rendered in --font-mark (Press Start 2P, subsetted). */
  shortName: string;
  role: string;
  location: string;
  availability: {
    open: boolean;
    /** Concrete date beats "let's work together". null = available now. */
    from: string | null;
    label: string;
  };
  email: string;
  resumeUrl: string | null;
  socials: readonly Social[];
  nav: readonly NavItem[];
  meta: {
    title: string;
    description: string;
    url: string;
    ogImage: string;
  };
}

export interface SpecRow {
  key: string;
  value: string;
}

export interface AboutContent {
  /** BASED / DOING / WORKS WITH / GOOD AT / WEAK AT.
      WEAK AT is not optional — a stated limit is what stops the section
      reading as generated. */
  spec: readonly SpecRow[];
  paragraphs: readonly string[];
  portrait?: { src: string; alt: string };
}

export interface ApproachItem {
  index: string;
  statement: string;
}

/* ── Typed but not rendered today ──────────────────────────────────────
   The user has no material for these yet. Keeping the shapes here means
   switching them on later is a data change, not a refactor.           */

export interface TrackEntry {
  /** "2025.11" — sorts lexically, reads as a changelog. */
  date: string;
  event: string;
  learned?: string;
  /** Ongoing. Renders "— present" and always sorts to the top, so the
      date field can stay a plain sortable stamp. */
  current?: boolean;
}

export interface StackGroup {
  label: "daily" | "comfortable" | "learning" | "tried-not-sold";
  items: readonly string[];
}
