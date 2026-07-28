import type { Project } from "./types";

/* ⚠ PLACEHOLDER COPY — REPLACE BEFORE DEPLOY.
   The titles are yours. Everything else (tagline, summary, year, role,
   stack, status) I inferred from the names, because the previous copy was
   Minecraft lorem that did not match the products at all. I don't know
   what these actually do — rewrite them.

   VOICE: dry and specific. Concrete numbers, short declaratives, no
   adjectives doing emotional work. "Shipped in six weeks. 400 users."
   Not "a passionate exploration of delightful UX."

   `thumbnail` is intentionally omitted on all four. That is a supported
   state: the desktop work index has no thumbnail slot, so a row without
   an image is complete, and PixelImage renders a designed placeholder on
   mobile. Add `thumbnail: "/images/projects/<slug>.png"` when you have
   real ones — never point it at a file that isn't there. */

/* Annotated rather than `as const satisfies`: that narrows to the literal
   shape, which drops absent optional keys (thumbnail) from the type and
   infers `links: []` as never[]. Consumers need the interface. */
export const projects: readonly Project[] = [
  {
    slug: "nomad-table",
    index: "01",
    title: "Nomad Table",
    tagline: "Booking and seating for restaurants that move.",
    summary:
      "A scheduling tool for pop-ups and supper clubs, where the venue changes every service. Handles seating, waitlists and no-show tracking.",
    year: "2025",
    role: "Design + build",
    stack: ["TypeScript", "React", "Node", "Postgres"],
    status: "wip",
    links: [],
    featured: true,
  },
  {
    slug: "cited-ai-seo",
    index: "02",
    title: "Cited AI SEO",
    tagline: "Tracks which pages language models actually cite.",
    summary:
      "Search is shifting from ten blue links to model answers. This measures whether a site shows up in them, and why it doesn't.",
    year: "2025",
    role: "Solo",
    stack: ["TypeScript", "Next.js", "Postgres"],
    status: "wip",
    links: [],
    featured: true,
  },
  {
    slug: "billing-saas",
    index: "03",
    title: "Billing SaaS",
    tagline: "Usage-based invoicing without the spreadsheet step.",
    summary:
      "Metering, proration and invoice generation for products that charge on consumption rather than seats.",
    year: "2024",
    role: "Frontend",
    stack: ["TypeScript", "React", "Stripe"],
    status: "wip",
    links: [],
    featured: true,
  },
  {
    slug: "boardroom",
    index: "04",
    title: "Boardroom",
    tagline: "Meeting notes that survive the meeting.",
    summary:
      "Turns recordings into decisions and owners, then chases the owners. Built after one too many meetings that produced nothing.",
    year: "2024",
    role: "Solo",
    stack: ["TypeScript", "React", "Node"],
    status: "wip",
    links: [],
    featured: true,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
