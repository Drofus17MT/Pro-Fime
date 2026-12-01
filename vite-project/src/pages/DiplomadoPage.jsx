import { useParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import ImageGrid from "../components/ImageGrid";
import diplomadosData from "../data/diplomados.json";

export default function DiplomadoPage() {
  const { id } = useParams();
  const data = diplomadosData.diplomados[id];

  if (!data) {
    return <p className="empty-state">Diplomado no encontrado.</p>;
  }

  const images = data.files.map((file, index) => ({
    src: `${diplomadosData.imageBasePath}/${data.folder}/${file}`,
    alt: `${data.title}, fotografía ${index + 1}`,
  }));

  return (
    <>
      <PageHero title={data.title} subtitle={data.subtitle} />
      <section className="gallery-section" aria-labelledby="gallery-title">
        <div className="gallery-heading">
          <div>
            <p className="section-eyebrow">Memoria fotográfica</p>
            <h2 id="gallery-title">Momentos del diplomado</h2>
          </div>
          <p>{images.length} fotografías · optimizadas para carga rápida</p>
        </div>
        <ImageGrid
          key={id}
          images={images}
          columns={diplomadosData.imagesPerRow}
          initialCount={8}
          batchSize={8}
        />
      </section>
    </>
  );
}
