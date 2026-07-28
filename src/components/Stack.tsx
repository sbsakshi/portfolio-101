import SectionHeader from "./SectionHeader";
import { stack } from "../content";
import "./Stack.css";

/* Deliberately NOT percentage bars or a wall of logos — the two clearest
   amateur tells on a portfolio. This is a ledger of what gets reached for,
   which is information; a logo grid is not.

   The "tried, not sold" row is the one that does the work: it is an
   opinion, and an opinion is what stops a tool list reading as a CV dump.
   It renders only when it has entries. */

const LABELS: Record<string, string> = {
  daily: "Daily",
  comfortable: "Comfortable",
  learning: "Learning",
  "tried-not-sold": "Tried, not sold",
};

export default function Stack() {
  const groups = stack.filter((g) => g.items.length > 0);

  return (
    <section className="stack" id="stack">
      <div className="stack__inner">
        <SectionHeader
          index="04"
          label="Stack"
          heading="What I actually reach for."
        />

        <dl className="stack__list">
          {groups.map((group) => (
            <div className="stack__row" key={group.label}>
              <dt className="stack__label label">{LABELS[group.label]}</dt>
              <dd className="stack__items">
                {group.items.map((item) => (
                  <span className="stack__chip" key={item}>
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
