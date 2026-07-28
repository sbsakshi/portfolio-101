import type { ApproachItem } from "./types";

/* These are compressed from your own resume bullets — they are opinions
   you already hold and have already shipped, not invented filler:

     01 ← "Enforced role-scoped access at the query layer rather than by
           hiding UI"
     02 ← "making the privacy boundary a data guarantee the client cannot
           leak around"
     03 ← "promoting 'never responded' from a silent gap into a state the
           system acts on"
     04 ← "moving one-time friction onto the host instead of permanent
           ambiguity into the data model"
     05 ← "Modeled checks as versioned data rather than hardcoded logic"

   Edit freely, but keep them short, declarative, and defensible. At least
   one should be mildly contentious — an opinion nobody could disagree
   with is a platitude, and platitudes are what make a portfolio read as
   generated. */

export const approach: readonly ApproachItem[] = [
  {
    index: "01",
    statement: "Access control belongs in the query layer, not in hidden UI.",
  },
  {
    index: "02",
    statement:
      "If a client bug can break your privacy rule, it was never a privacy rule.",
  },
  {
    index: "03",
    statement: "“Never responded” is a state. Make the system act on it.",
  },
  {
    index: "04",
    statement:
      "One-time friction for the user beats permanent ambiguity in the data model.",
  },
  {
    index: "05",
    statement: "Version your rules as data, or you can't explain last month's score.",
  },
];
