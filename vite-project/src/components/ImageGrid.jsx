import { useState } from "react";

/** Cuadrícula responsive con carga progresiva para galerías grandes. */
export default function ImageGrid({
  images,
  columns = 4,
  gap = "1rem",
  className = "imgdiplomados",
  initialCount = images.length,
  batchSize = 8,
}) {
  const [visibleCount, setVisibleCount] = useState(() => Math.min(initialCount, images.length));

  const visibleImages = images.slice(0, visibleCount);
  const remaining = images.length - visibleCount;

  return (
    <div className="gallery-block">
      <div
        className={`image-grid ${className}`}
        style={{ "--grid-columns": columns, "--grid-gap": gap }}
      >
        {visibleImages.map((image) => (
          <figure className="image-frame" key={image.src}>
            <img
              src={image.src}
              alt={image.alt || ""}
              loading="lazy"
              decoding="async"
              sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 25vw"
              style={image.style}
            />
          </figure>
        ))}
      </div>

      {remaining > 0 && (
        <div className="gallery-actions">
          <p aria-live="polite">
            Mostrando {visibleCount} de {images.length} fotografías
          </p>
          <button
            type="button"
            className="gallery-more"
            onClick={() => setVisibleCount((count) => Math.min(count + batchSize, images.length))}
          >
            Cargar {Math.min(batchSize, remaining)} fotos más
          </button>
        </div>
      )}
    </div>
  );
}
