import { Deck } from "@revealjs/react";
import RevealNotes from "reveal.js/plugin/notes";
import slides from "./slides";

import "reveal.js/reveal.css";
import "reveal.js/theme/black.css";

export function Presentation() {
  return (
    <Deck
      config={{
        width: 1280,
        height: 720,
        margin: 0.08,
        hash: true,
        controls: true,
        progress: true,
        slideNumber: "c/t",
        transition: "slide",
        transitionSpeed: "fast",
      }}
      plugins={[RevealNotes]}
    >
      {slides}
    </Deck>
  );
}
