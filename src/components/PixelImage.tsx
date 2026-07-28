import { useState } from "react";
import "./PixelImage.css";

interface PixelImageProps {
  src?: string;
  alt?: string;
  /** Shown in the empty state, e.g. a project index. */
  caption?: string;
  className?: string;
}

/* Absence must look designed, not broken.

   Two layers of defence, because the old build shipped four <img> tags
   pointing at files that did not exist:
     1. no `src` at all  -> empty state, never a request
     2. `src` that 404s  -> onError swaps to the same empty state, so a
                            typo can never render a broken-image glyph */
export default function PixelImage({
  src,
  alt = "",
  caption,
  className,
}: PixelImageProps) {
  const [failed, setFailed] = useState(false);
  const showEmpty = !src || failed;

  const classes = ["pixel-image", className].filter(Boolean).join(" ");

  if (showEmpty) {
    return (
      <div className={`${classes} pixel-image--empty`} aria-hidden="true">
        {caption && <span className="pixel-image__caption">{caption}</span>}
      </div>
    );
  }

  return (
    <img
      className={classes}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
