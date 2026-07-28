import type { SiteContent } from "./types";

export const site: SiteContent = {
  name: "Sakshi Bansal",
  shortName: "SB",
  role: "Full stack developer",
  location: "Chennai, India",

  availability: {
    open: true,
    // ⚠ CONFIRM: you graduate May 2027. If you're looking for internships
    // now, put a date here — "Available from June 2026" reads as real in a
    // way that "open to opportunities" never does.
    from: null,
    label: "Open to work",
  },

  email: "sakshi.sb2006@gmail.com",

  // ⚠ Your resume has a real phone number. It is deliberately NOT here —
  // an email on a public page is normal, a mobile number invites spam.
  // Add it if you disagree, but that's the reasoning.

  // null => the Resume link is not rendered anywhere. Export the LaTeX to
  // public/resume.pdf and change this one string to light it up in both
  // the header nav and the hero CTA row.
  resumeUrl: null,

  // ⚠ CONFIRM: your resume still says YOUR-USERNAME. Entries with an empty
  // href are filtered out at render, so this ships email-only rather than
  // shipping dead links. Fill these in and they appear everywhere.
  socials: [
    { label: "GitHub", handle: "", href: "" },
    { label: "LinkedIn", handle: "", href: "" },
  ],

  nav: [
    { label: "Work", href: "#work" },
    { label: "Approach", href: "#approach" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],

  meta: {
    title: "Sakshi Bansal — Full Stack Developer",
    description:
      "Full stack developer. I build products people actually use, from the pixels to the plumbing.",
    url: "",
    ogImage: "/images/base.png",
  },
};

/** Socials with a real href. Use this, not site.socials, when rendering. */
export const activeSocials = site.socials.filter((s) => s.href.length > 0);
