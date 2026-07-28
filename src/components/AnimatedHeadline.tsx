import { useEffect, useRef } from "react";
import "./AnimatedHeadline.css";

interface AnimatedHeadlineProps {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  staggerSeconds?: number;
}

export default function AnimatedHeadline({
  text,
  as: Tag = "h1",
  className,
  staggerSeconds = 0.05,
}: AnimatedHeadlineProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const heading = headingRef.current;
    if (!heading) return;

    heading.textContent = "";

    const words = text.split(" ");

    words.forEach((word, index) => {
      const span = document.createElement("span");
      span.className = "word-reveal";
      span.textContent = word;
      span.style.animationDelay = `${index * staggerSeconds}s`;
      heading.appendChild(span);

      if (index < words.length - 1) {
        heading.appendChild(document.createTextNode(" "));
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <Tag ref={headingRef} className={className}>{text}</Tag>;
}
