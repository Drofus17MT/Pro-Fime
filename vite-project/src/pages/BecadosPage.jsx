import PageHero from "../components/PageHero";
import ImageGrid from "../components/ImageGrid";
import data from "../data/becados.json";

export default function BecadosPage() {
  return (
    <>
      <PageHero
        title="Galería de becados"
        subtitle="Conoce a estudiantes que han ampliado su formación académica con el apoyo de PROFIME."
      />
      <section className="gallery-section" aria-labelledby="becados-gallery-title">
        <div className="gallery-heading">
          <div>
            <p className="section-eyebrow">Movilidad estudiantil</p>
            <h2 id="becados-gallery-title">Historias que cruzan fronteras</h2>
          </div>
          <p>{data.images.length} fotografías</p>
        </div>
        <ImageGrid images={data.images} columns={data.gridColumns} initialCount={8} />
      </section>
    </>
  );
}
