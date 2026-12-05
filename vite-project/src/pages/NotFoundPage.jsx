import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";

export default function NotFoundPage() {
  return (
    <>
      <PageHero
        title="Página no encontrada"
        subtitle="La página que buscas no existe o fue movida"
      />
      <hr className="separator" />
      <section className="part" style={{ textAlign: "center", padding: "3rem 1rem" }}>
        <Link to="/" className="cta-button">Volver al inicio</Link>
      </section>
    </>
  );
}
