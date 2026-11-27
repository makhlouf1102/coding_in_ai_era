import { Slide } from "@revealjs/react";
import talk from "./slides.json";

// Content shape shared by the JSON source and the plain Reveal bullet renderer.
type TalkSlide = {
  id: string;
  title: string;
  subtitle?: string;
  bullets: string[];
  notes: string;
  visual?: string;
  visualAlt?: string;
  visualSide?: "left" | "right";
};

const slides = (talk.slides as TalkSlide[]).map((slide, index) => (
  <Slide key={slide.id} notes={slide.notes} data-slide-id={slide.id}>
    <article
      aria-label={`Diapositive ${index + 1}`}
      className={`talk-slide talk-slide--image-${slide.visualSide ?? "right"}`}
    >
      {slide.visual
        ? <img className="talk-visual" src={slide.visual} alt={slide.visualAlt ?? ""} />
        : <div className="talk-image-placeholder" role="img" aria-label={`Image à ajouter : ${slide.visualAlt ?? slide.title}`}>Lien à ajouter</div>}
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
