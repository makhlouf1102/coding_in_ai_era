import { Deck, Markdown } from "@revealjs/react";
import slides from "../slides.md?raw";

import "reveal.js/reveal.css";
import "reveal.js/theme/white.css";

export function Presentation() {
  return (
    <Deck
      config={{
        width: 1280,
        height: 720,
        margin: 0.1,
        hash: true,
        controls: true,
        progress: true,
        slideNumber: "c/t",
        transition: "slide",
      }}
    >
      <Markdown options={{ smartypants: true }}>{slides}</Markdown>
    </Deck>
  );
}
