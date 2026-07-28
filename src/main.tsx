import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import App from "./App";
// Order matters: tokens define the custom properties, base consumes them,
// portal-seam holds the pin contract, component CSS layers on top.
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/portal-seam.css";
import "./index.css";

gsap.registerPlugin(ScrollTrigger);

// Mobile browsers fire a resize every time the URL bar collapses, which
// re-measures every pinned trigger mid-scroll and makes the portal jitter.
// This is the correct fix; see the vh-vs-svh note in styles/portal-seam.css.
ScrollTrigger.config({ ignoreMobileResize: true });

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
