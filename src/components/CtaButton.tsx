import { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import "./CtaButton.css";

interface CtaButtonBaseProps {
  children: string;
  /** primary = ember fill (--ink-950 text on it is 8.4:1).
      ghost = 1px --rule border. Never colour alone. */
  variant?: "primary" | "ghost";
}

type CtaButtonProps =
  | (CtaButtonBaseProps & { href: string } & AnchorHTMLAttributes<HTMLAnchorElement>)
  | (CtaButtonBaseProps & { href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>);

function ArrowIcon() {
  return (
    <svg
      className="cta-arrow"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M5 12H19M19 12L13 6M19 12L13 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function CtaButton({
  children,
  href,
  className,
  variant = "primary",
  ...rest
}: CtaButtonProps) {
  const content = (
    <>
      <span className="cta-fill" aria-hidden="true" />
      <span className="cta-text">{children}</span>
      <span className="cta-icon" aria-hidden="true">
        <ArrowIcon />
      </span>
    </>
  );

  const classes = ["cta-button", `cta-button--${variant}`, className]
    .filter(Boolean)
    .join(" ");

  if (href !== undefined) {
    return (
      <a
        href={href}
        className={classes}
        {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </button>
  );
}
