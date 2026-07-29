import type { Project } from "./types";

/* ⚠ CONFIRM: years and statuses are inferred. Statuses use your own labels
   where you gave them ("in development", "client project").

   Ordered strongest-first rather than reverse-chronologically: this is a
   portfolio, and the first two rows are the ones most visitors read.

   Taglines are compressed from your own writing. The register is already
   right in the source material — specific, declarative, no adjectives
   doing emotional work — so this is mostly cutting, not rewriting. */

export const projects: readonly Project[] = [
  {
    slug: "small-world-os",
    index: "01",
    title: "Small World OS",
    tagline:
      "Replaced WhatsApp-thread coordination for a multi-city events company.",
    summary:
      "An internal operations platform covering event creation, volunteer assignment, check-in, post-event review and issue escalation, scoped directly with the founder. Time-based and side-effecting work runs through a Postgres-backed job queue, with jobs enqueued in the same transaction as the state change they follow — so a committed assignment cannot lose its job, and a rollback cannot fire a stray notification. Volunteer assignment is an explicit state machine with a 24-hour expiry worker, which promotes “never responded” from a silent gap into a state the system acts on.",
    year: "2025",
    role: "Solo · client work",
    stack: ["FastAPI", "PostgreSQL", "Procrastinate", "Next.js"],
    status: "live",
    thumbnail: "/images/small-world-os.jpg",
    thumbnailAlt: "Small World OS interface",
    links: [
      {
        kind: "repo",
        label: "Code",
        href: "https://github.com/sbsakshi/small-world",
      },
    ],
    featured: true,
  },
  {
    slug: "boardroom-ai",
    index: "02",
    title: "Boardroom AI",
    tagline:
      "A panel of AI advisors that genuinely disagree, then a verdict you can audit.",
    summary:
      "A multi-agent adversarial advisory board that stress-tests startup ideas through structured expert debate and returns a GO / NO-GO / CONDITIONAL verdict. Built as an explicit state graph — parse_idea → three specialist agents → moderator → debate → synthesis → report — rather than one long prompt chain, so every stage has a typed contract, can be replayed in isolation, and one agent failing degrades a section instead of collapsing the run. The moderator surfaces only the single most consequential conflict and freezes individual scores afterwards, so debate can't quietly launder five opinions into one agreeable average.",
    year: "2026",
    role: "Solo",
    stack: ["Python", "LangGraph", "FastAPI", "Gemini", "React"],
    status: "wip",
    links: [
      {
        kind: "repo",
        label: "Code",
        href: "https://github.com/sbsakshi/boardRoom-AI",
      },
    ],
    featured: true,
  },
  {
    slug: "cited",
    index: "03",
    title: "Cited",
    tagline:
      "Audits whether a site is readable by crawlers that don't run JavaScript.",
    summary:
      "Three decoupled layers — a multi-profile fetcher, a versioned check engine, and a reporter — so checks can be versioned and audited independently of scoring or UI. Each target is fetched through plain HTTP, headless-rendered and mobile profiles, and the delta between them is treated as a first-class finding. Checks are versioned data rather than hardcoded logic, which buys same-input-same-score reproducibility and a public changelog.",
    year: "2026",
    role: "Solo",
    stack: ["FastAPI", "PostgreSQL", "Playwright", "Next.js"],
    status: "wip",
    thumbnail: "/images/cited.png",
    thumbnailAlt: "Cited interface",
    links: [
      {
        kind: "demo",
        label: "Live",
        href: "https://cited-opal.vercel.app/",
      },
    ],
    featured: true,
  },
  {
    slug: "regulars",
    index: "04",
    title: "Regulars",
    tagline:
      "Invite-gated dining, where the privacy boundary is a database guarantee.",
    summary:
      "A social dining app with an approval-gated reveal enforced by column-level RLS rather than conditional rendering, so the client cannot leak around it. Pre-approval map pins render on jittered neighbourhood centroids instead of true coordinates, closing the one UI surface that would otherwise expose the exact fact the reveal protects.",
    year: "2025",
    role: "Solo",
    stack: ["React Native", "TypeScript", "Supabase", "PostGIS"],
    status: "wip",
    thumbnail: "/images/regulars.png",
    thumbnailAlt: "Regulars interface",
    links: [],
    featured: true,
  },
  {
    slug: "loyaltyops",
    index: "05",
    title: "LoyaltyOps",
    tagline:
      "Agent console for memberships and points, with the retention analytics behind it.",
    summary:
      "An agent-facing web console for managing customer memberships, reward points and transaction history, with real-time updates for accrual and redemption events. Role-based access control with protected routes separates admin from staff, and analytics dashboards track retention, repeat purchases and engagement. Built around the unglamorous parts — empty states, error handling and CSV export — because that is what operational tools are actually used for.",
    year: "2025",
    role: "Solo",
    stack: ["Next.js 14", "React", "TypeScript", "Tailwind", "PostgreSQL"],
    status: "live",
    thumbnail: "/images/loyaltyops.jpg",
    thumbnailAlt: "LoyaltyOps interface",
    links: [
      {
        kind: "repo",
        label: "Code",
        href: "https://github.com/sbsakshi/customer-loyalty-sass",
      },
      {
        kind: "demo",
        label: "Live",
        href: "https://customer-loyalty-sass.vercel.app/login",
      },
    ],
    featured: true,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
