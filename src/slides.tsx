import { Slide } from "@revealjs/react";
import { useEffect, useState } from "react";
import mermaid from "mermaid";
import talk from "./slides.json";

let mermaidInitialized = false;

if (!mermaidInitialized) {
  mermaid.initialize({
    startOnLoad: false,
    securityLevel: "strict",
    theme: "base",
    themeVariables: {
      background: "transparent",
      primaryColor: "#20252b",
      primaryTextColor: "#f5f5f5",
      primaryBorderColor: "#64d8d2",
      lineColor: "#9ed8d5",
      secondaryColor: "#20252b",
      tertiaryColor: "#171a1e",
      fontFamily: "Arial, sans-serif",
      fontSize: "22px",
    },
    flowchart: {
      htmlLabels: false,
      curve: "linear",
      nodeSpacing: 40,
      rankSpacing: 52,
    },
  });
  mermaidInitialized = true;
}

// Content shape shared by the JSON source and the plain Reveal bullet renderer.
type TalkSlide = {
  id: string;
  title: string;
  subtitle?: string;
  bullets: string[];
  notes: string;
  visual?: string;
  visuals?: { src: string; label: string }[];
  diagram?: string;
  visualAlt?: string;
  visualSide?: "left" | "right";
};

function MermaidDiagram({ id, source, alt }: { id: string; source: string; alt: string }) {
  const [svg, setSvg] = useState("");
  const [renderFailed, setRenderFailed] = useState(false);

  useEffect(() => {
    let isCurrent = true;

    async function render() {
      try {
        const result = await mermaid.render(`talk-diagram-${id}`, source);
        if (isCurrent) {
          setSvg(result.svg);
          setRenderFailed(false);
        }
      } catch {
        if (isCurrent) setRenderFailed(true);
      }
    }

    void render();
    return () => {
      isCurrent = false;
    };
  }, [id, source]);

  return (
    <div className="talk-diagram" role="img" aria-label={alt}>
      {svg && <div className="talk-diagram-svg" dangerouslySetInnerHTML={{ __html: svg }} />}
      {!svg && renderFailed && <pre>{source}</pre>}
    </div>
  );
}

function SlideVisual({ slide }: { slide: TalkSlide }) {
  if (slide.diagram) {
    return <MermaidDiagram id={slide.id} source={slide.diagram} alt={slide.visualAlt ?? slide.title} />;
  }

  if (slide.visuals?.length) {
    return (
      <div className="talk-logo-group" role="group" aria-label={slide.visualAlt ?? slide.title}>
        {slide.visuals.map((visual) => (
          <figure key={visual.src}>
            <img src={visual.src} alt="" />
            <figcaption>{visual.label}</figcaption>
          </figure>
        ))}
      </div>
    );
  }

  if (slide.visual) {
    return <img className="talk-visual" src={slide.visual} alt={slide.visualAlt ?? ""} />;
  }

  return (
    <div className="talk-image-placeholder" role="img" aria-label={`Image à ajouter : ${slide.visualAlt ?? slide.title}`}>
      Lien à ajouter
    </div>
  );
}

const slides = (talk.slides as TalkSlide[]).map((slide, index) => (
  <Slide key={slide.id} notes={slide.notes} data-slide-id={slide.id}>
    <article
      aria-label={`Diapositive ${index + 1}`}
      className={`talk-slide talk-slide--image-${slide.visualSide ?? "right"}`}
    >
      <SlideVisual slide={slide} />
      <div className="talk-copy">
        {index === 0 ? <h1>{slide.title}</h1> : <h2>{slide.title}</h2>}
        {slide.subtitle && <p className="talk-subtitle">{slide.subtitle}</p>}
        {slide.bullets.length > 0 && (
          <ul>
            {slide.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
          </ul>
        )}
      </div>
    </article>
  </Slide>
));

export default slides;
