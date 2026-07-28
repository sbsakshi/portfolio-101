import { HTMLAttributes, ReactNode, useRef } from "react";
import "./MagicCard.css";

interface MagicCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
}

export default function MagicCard({ children, className, ...rest }: MagicCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const handleMouseEnter = () => {
    cardRef.current?.style.setProperty("--opacity", "1");
  };

  const handleMouseLeave = () => {
    cardRef.current?.style.setProperty("--opacity", "0");
  };

  const classes = ["magic-card", className].filter(Boolean).join(" ");

  return (
    <div
      ref={cardRef}
      className={classes}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...rest}
    >
      <div className="magic-card-border" aria-hidden="true" />
      <div className="magic-card-glow" aria-hidden="true" />
      <div className="magic-card-content">{children}</div>
    </div>
  );
}
