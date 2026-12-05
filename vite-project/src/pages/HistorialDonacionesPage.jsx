import GeneracionCard from "../components/GeneracionCard";
import PageHero from "../components/PageHero";
import data from "../data/historialDonaciones.json";

export default function HistorialDonacionesPage() {
  return (
    <>
      <PageHero
        title="Historial de Donaciones"
        subtitle="Generaciones que han hecho posible la movilidad académica de nuestros estudiantes."
      />

      <section className="donation-history-intro" aria-label="Agradecimiento a las generaciones donadoras">
        <p>{data.intro}</p>
      </section>

      <div className="donation-history-list">
        {data.generaciones.map((gen, i) => (
          <GeneracionCard key={i} title={gen.title} images={gen.images} />
        ))}
      </div>
    </>
  );
}
