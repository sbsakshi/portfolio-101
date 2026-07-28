import type { ApproachItem } from "./types";

/* The highest-leverage anti-generic section on the site. These are drafts
   — edit them until they are things YOU would actually say and defend.

   Rules that make this section work:
   - Short. One or two lines. If it needs a third, it's an essay, not an
     opinion.
   - Declarative. No "I believe that" or "I try to".
   - At least one should be mildly contentious. An opinion nobody could
     disagree with isn't an opinion, it's a platitude, and platitudes are
     exactly what makes a portfolio read as generated. */

export const approach: readonly ApproachItem[] = [
  {
    index: "01",
    statement: "Ship the ugly version Friday. Polish it Monday.",
  },
  {
    index: "02",
    statement: "If it needs a tooltip, it needs a redesign.",
  },
  {
    index: "03",
    statement: "I'd rather delete a feature than document it.",
  },
  {
    index: "04",
    statement:
      "Every animation should answer a question the user already had.",
  },
];
