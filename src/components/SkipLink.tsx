import "./SkipLink.css";

/** First focusable element on the page. Must stay first in App's tree. */
export default function SkipLink() {
  return (
    <a className="skip-link" href="#main">
      Skip to content
    </a>
  );
}
