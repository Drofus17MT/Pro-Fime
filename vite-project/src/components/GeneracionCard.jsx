/**
 * GeneracionCard - Sección con título + galería de imágenes de una generación donadora.
 *
 * @param {string} title - Nombre de la generación
 * @param {Object[]} images - Array de { src, alt }
 */
export default function GeneracionCard({ title, images }) {
  return (
    <section className="donation-generation">
      <h2 className="donation-generation-title">{title}</h2>
      <div className="donation-generation-gallery">
        {images.map((img, i) => (
          <img key={i} src={img.src} alt={img.alt} loading="lazy" decoding="async" />
        ))}
      </div>
    </section>
  );
}
