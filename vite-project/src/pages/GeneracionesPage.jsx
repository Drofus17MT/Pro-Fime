import PageHero from "../components/PageHero";
import ImageGrid from "../components/ImageGrid";
import data from "../data/generaciones.json";

export default function GeneracionesPage() {
  return (
    <>
      <PageHero
        title="Galería de generaciones"
        subtitle="Una memoria visual de la Facultad y de las personas que han construido su historia."
      />
      <section className="gallery-section" aria-labelledby="generaciones-gallery-title">
        <div className="gallery-heading">
          <div>
            <p className="section-eyebrow">Archivo PROFIME</p>
            <h2 id="generaciones-gallery-title">Generaciones que dejan huella</h2>
          </div>
          <p>{data.images.length} fotografías</p>
        </div>
        <ImageGrid images={data.images} columns={data.gridColumns} initialCount={8} />
      </section>
    </>
  );
}
