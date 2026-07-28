import type { SiteContent } from "./types";

/* ⚠ CONFIRM BEFORE DEPLOY — the marked fields below are my best guess or
   are placeholders. Nothing here 404s or fabricates a link, but the
   socials will not render until they have real hrefs. */

export const site: SiteContent = {
  name: "Sakshi Bansal",
  shortName: "SB",
  role: "Product Engineer",
  location: "Bengaluru, IST",

  availability: {
    open: true,
    // A concrete date reads as real. null = "available now".
    from: null,
    label: "Open to work",
  },

  // ⚠ CONFIRM: taken from the account this project was built under.
  // Putting an address on a public page is your call, not mine.
  email: "mittalk0111@gmail.com",

  // null => the Resume link is not rendered anywhere. Drop a real
  // public/resume.pdf in and change this one string to light it up in
  // both the header nav and the hero CTA row.
  resumeUrl: null,

  // ⚠ CONFIRM: I do not know these handles. Entries with an empty href
  // are filtered out at render time, so this ships as "email only"
  // rather than shipping dead links.
  socials: [
    { label: "GitHub", handle: "", href: "" },
    { label: "LinkedIn", handle: "", href: "" },
    { label: "X", handle: "", href: "" },
  ],

  nav: [
    { label: "Work", href: "#work" },
    { label: "Approach", href: "#approach" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],

  meta: {
    title: "Sakshi Bansal — Product Engineer",
    description:
      "Product engineer. I build products people actually use, from the pixels to the plumbing.",
    url: "",
    ogImage: "/images/base.png",
  },
};

/** Socials with a real href. Use this, not site.socials, when rendering. */
export const activeSocials = site.socials.filter((s) => s.href.length > 0);
