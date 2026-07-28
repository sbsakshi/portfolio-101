import "./Marquee.css";

interface MarqueeProps {
  keywords: string[];
  direction?: "left" | "right";
  speedSeconds?: number;
  frameImage?: string;
}

function buildLoopText(keywords: string[]) {
  return keywords.join(" • ") + " • ";
}

export default function Marquee({
  keywords,
  direction = "left",
  speedSeconds = 22,
  frameImage = "/images/portal-frame.png",
}: MarqueeProps) {
  const loopText = buildLoopText(keywords);
  const isReversed = direction === "right";

  return (
    <section className={`marquee-section ${isReversed ? "marquee-section--right" : ""}`}>
      {/* Back half sits under the ribbons, front half over them, so the text
          disappears into the near pillar and re-emerges past the opening. */}
      <div className="marquee-portal-wrap marquee-portal-wrap--back">
        <div className="marquee-portal-glow" aria-hidden="true" />
        <img className="marquee-portal" src={frameImage} alt="" aria-hidden="true" />
      </div>

      <div className="marquee-ribbon marquee-ribbon--a">
        <div
          className={`marquee--textwrapper-hold ${isReversed ? "reverse" : ""}`}
          style={{ animationDuration: `${speedSeconds}s` }}
        >
          <span className="marquee-text">{loopText}</span>
          <span className="marquee-text" aria-hidden="true">{loopText}</span>
        </div>
      </div>

      <div className="marquee-ribbon marquee-ribbon--b">
        <div
          className={`marquee--textwrapper-hold ${isReversed ? "" : "reverse"}`}
          style={{ animationDuration: `${speedSeconds}s` }}
        >
          <span className="marquee-text">{loopText}</span>
          <span className="marquee-text" aria-hidden="true">{loopText}</span>
        </div>
      </div>

      <div className="marquee-portal-wrap marquee-portal-wrap--front">
        <img className="marquee-portal" src={frameImage} alt="" aria-hidden="true" />
      </div>
    </section>
  );
}
