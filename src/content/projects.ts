import type { Project } from "./types";

/* Real projects, taken from the resume. The old Nomad Table / Cited AI SEO
   / Billing SaaS / Boardroom entries were invented and are gone.

   ⚠ CONFIRM: years and statuses. The resume dates the experience but not
   the projects, so the years below are my inference. Statuses come from
   the resume's own labels ("client project", "personal project",
   "in development").

   Taglines are compressed from your own bullets — the resume already
   writes in the register this site wants: specific, declarative, no
   adjectives doing emotional work. */

export const projects: readonly Project[] = [
  {
    slug: "small-world-os",
    index: "01",
    title: "Small World OS",
    tagline:
      "Replaced WhatsApp-thread coordination for a multi-city events company.",
    summary:
      "An internal operations platform covering event creation, volunteer assignment, check-in, post-event review and issue escalation, scoped directly with the founder. Time-based and side-effecting work runs through a Postgres-backed job queue, with jobs enqueued in the same transaction as the state change they follow — so a committed assignment cannot lose its job, and a rollback cannot fire a stray notification.",
    year: "2025",
    role: "Solo · client work",
    stack: ["FastAPI", "PostgreSQL", "Procrastinate", "Next.js"],
    status: "private",
    links: [],
    featured: true,
  },
  {
    slug: "regulars",
    index: "02",
    title: "Regulars",
    tagline:
      "Invite-gated dining, where the privacy boundary is a database guarantee.",
    summary:
      "A social dining app with an approval-gated reveal enforced by column-level RLS rather than conditional rendering, so the client cannot leak around it. Pre-approval map pins render on jittered neighbourhood centroids instead of true coordinates, closing the one UI surface that would otherwise expose the exact fact the reveal protects.",
    year: "2025",
    role: "Solo",
    stack: ["React Native", "TypeScript", "Supabase", "PostGIS"],
    status: "wip",
    links: [],
    featured: true,
  },
  {
    slug: "sentinel",
    index: "03",
    title: "Sentinel",
    tagline: "Audits whether a site is readable by crawlers that don't run JavaScript.",
    summary:
      "Three decoupled layers — a multi-profile fetcher, a versioned check engine, and a reporter — so checks can be versioned and audited independently of scoring or UI. Each target is fetched through plain HTTP, headless-rendered and mobile profiles, and the delta between them is treated as a first-class finding.",
    year: "2026",
    role: "Solo",
    stack: ["FastAPI", "PostgreSQL", "Playwright", "Next.js"],
    status: "wip",
    links: [],
    featured: true,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
