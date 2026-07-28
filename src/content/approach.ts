import type { ApproachItem } from "./types";

/* Every statement is Sakshi's own, compressed. Sources:
   01, 03, 05  ← the "allergic to generic" / applied-psychology writeup
   02, 04, 06  ← resume bullets and the Boardroom AI teardown

   Deliberately alternates design-psychology and engineering, because the
   combination is the actual position: someone who argues about cognitive
   load AND about where access control lives. Either alone is common;
   both together is not.

   Rules if you edit: short, declarative, defensible. At least one should
   be mildly contentious — an opinion nobody could disagree with is a
   platitude, and platitudes are what make a portfolio read as generated. */

export const approach: readonly ApproachItem[] = [
  {
    index: "01",
    statement: "If it looks like every other landing page, it's wrong.",
  },
  {
    index: "02",
    statement: "Access control belongs in the query layer, not in hidden UI.",
  },
  {
    index: "03",
    statement:
      "One extra click loses a third of your users. Design like that's true, because it is.",
  },
  {
    index: "04",
    statement:
      "If a client bug can break your privacy rule, it was never a privacy rule.",
  },
  {
    index: "05",
    statement: "First principles, not frameworks-of-the-month.",
  },
  {
    index: "06",
    statement: "“Never responded” is a state. Make the system act on it.",
  },
];

/* Bench — all strong enough to swap in:

   "Every UI decision is a bet on how a mind will react. Make it deliberately."
   "I'd rather spend a week thinking than a month rebuilding."
   "Good interfaces don't look good. They feel inevitable."
   "One-time friction for the user beats permanent ambiguity in the data model."
   "Version your rules as data, or you can't explain last month's score."
   "A score you can't trace back to a claim is a number, not a judgement."
   "Averaging five opinions is how you launder disagreement into nothing." */
