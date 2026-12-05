import { useCallback, useEffect, useRef, useState } from "react";

export default function HeroSlider({ slides }) {
  const [current, setCurrent] = useState(0);
  const [manualPaused, setManualPaused] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [interactionPaused, setInteractionPaused] = useState(false);
  const timerRef = useRef(null);
  const paused = manualPaused || interactionPaused;

  const next = useCallback(() => {
    setCurrent((previous) => (previous + 1) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (paused) return undefined;
    timerRef.current = window.setInterval(next, 5000);
    return () => window.clearInterval(timerRef.current);
  }, [paused, next]);

  return (
    <section
      className="hero"
      id="inicio"
      aria-roledescription="carrusel"
      aria-label="Noticias destacadas"
      onMouseEnter={() => setInteractionPaused(true)}
      onMouseLeave={() => setInteractionPaused(false)}
      onFocusCapture={() => setInteractionPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setInteractionPaused(false);
      }}
    >
      <div className="hero-slider" aria-live="off">
        {slides.map((slide, index) => {
          const active = index === current;
          return (
            <article
              key={slide.bg}
              className={`hero-slide${active ? " active" : ""}`}
              aria-hidden={!active}
            >
              <img
                className="hero-image"
                src={slide.bg}
                alt=""
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
                decoding="async"
              />
              <div className="hero-overlay" />
              <div className="hero-content">
                <p className="hero-kicker">Fundación PROFIME</p>
                <h2 className="hero-title">{slide.title}</h2>
                <p className="hero-subtitle">{slide.subtitle}</p>
              </div>
            </article>
          );
        })}
      </div>

      <div className="slider-controls">
        <div className="slider-dots" aria-label="Seleccionar noticia">
          {slides.map((slide, index) => (
            <button
              key={slide.bg}
              type="button"
              className={`dot${index === current ? " active" : ""}`}
              onClick={() => setCurrent(index)}
              aria-label={`Mostrar noticia: ${slide.title}`}
              aria-current={index === current ? "true" : undefined}
            />
          ))}
        </div>
        <button
          type="button"
          className="slider-pause"
          onClick={() => setManualPaused((value) => !value)}
        >
          {manualPaused ? "Reanudar" : "Pausar"}
        </button>
      </div>
    </section>
  );
}
