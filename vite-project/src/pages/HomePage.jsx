import { Link } from "react-router-dom";
import HeroSlider from "../components/HeroSlider";

const SLIDES = [
  {
    title: "Desayuno de la Fraternidad",
    subtitle: "Cartas de agradecimiento a las generaciones que realizaron a la FUNDACION PROFIME | 18 de octubre 2025",
    bg: "/images/slide/slide_1.png",
  },
  {
    title: "Cumplimos 22 años",
    subtitle: "Fundación PROFIME 2025",
    bg: "/images/slide/slide_2.png",
  },
  {
    title: "Carta de Agradecimiento",
    subtitle: "Generaciones donadoras a la Fundación PROFIME | 29 de octubre 2025",
    bg: "/images/slide/slide_3.png",
  },
];

const COUNTRIES = [
  { name: "Francia", flag: "/images/flags/francia.png", emoji: "🇫🇷" },
  { name: "España", flag: "/images/flags/espana.png", emoji: "🇪🇸" },
  { name: "Alemania", flag: "/images/flags/alemania.png", emoji: "🇩🇪" },
  { name: "Inglaterra", flag: "/images/flags/inglaterra.png", emoji: "🇬🇧" },
  { name: "Canadá", flag: "/images/flags/canada.png", emoji: "🇨🇦" },
  { name: "Chile", flag: "/images/flags/chile.png", emoji: "🇨🇱" },
  { name: "EE.UU.", flag: "/images/flags/estados-unidos.png", emoji: "🇺🇸" },
  { name: "Corea S.", flag: "/images/flags/corea-del-sur.png", emoji: "🇰🇷" },
  { name: "Irlanda", flag: "/images/flags/irlanda.png", emoji: "🇮🇪" },
  { name: "Colombia", flag: "/images/flags/colombia.png", emoji: "🇨🇴" },
  { name: "Brasil", flag: "/images/flags/brasil.png", emoji: "🇧🇷" },
  { name: "Australia", flag: "/images/flags/australia.png", emoji: "🇦🇺" },
];

const ALLIES = ["Katcon", "Meritor", "Metalsa", "Nemak", "Ternium", "Viakable", "Vitro"];

const VALUES = [
  {
    title: "Educación",
    desc: "Promovemos la excelencia académica y el desarrollo integral de nuestros estudiantes mediante programas de apoyo.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <path d="M3 5.5c3.6-.6 6.5-.1 9 1.5 2.5-1.6 5.4-2.1 9-1.5v13c-3.6-.6-6.5-.1-9 1.5-2.5-1.6-5.4-2.1-9-1.5z" />
        <path d="M12 7v13" />
      </svg>
    ),
  },
  {
    title: "Comunidad",
    desc: "Fortalecemos los lazos entre egresados, estudiantes y la institución para crear una red de apoyo permanente.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20v-1.5A5.5 5.5 0 0 1 8 13h2a5.5 5.5 0 0 1 5.5 5.5V20" />
        <path d="M16 4.8a3.5 3.5 0 0 1 0 6.4M18 13.4a5.5 5.5 0 0 1 3.5 5.1V20" />
      </svg>
    ),
  },
  {
    title: "Innovación",
    desc: "Impulsamos la investigación y el desarrollo tecnológico de vanguardia en beneficio de la comunidad estudiantil.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <path d="M9 18h6M10 22h4" />
        <path d="M8.2 14.8a7 7 0 1 1 7.6 0c-.8.6-1.3 1.4-1.5 2.2H9.7c-.2-.8-.7-1.6-1.5-2.2Z" />
      </svg>
    ),
  },
  {
    title: "Resultados",
    desc: "Medimos nuestro éxito por el impacto positivo y tangible en la vida profesional y académica de los estudiantes.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <path d="M4 20v-7M10 20V9M16 20v-4M22 20H2" />
        <path d="m14 8 3 3 5-7" />
      </svg>
    ),
  },
];

export default function HomePage() {
  return (
    <>
      <section className="diploma-promo" aria-labelledby="diploma-promo-title">
        <div className="diploma-promo-shell">
          <div className="diploma-promo-media">
            <img
              src="/images/slide/bannerdiplomado.png"
              alt="Cartel del XIX Diplomado en Eficiencia Energética"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <div className="diploma-promo-copy">
            <p className="section-eyebrow">Formación continua</p>
            <h1 id="diploma-promo-title">XIX Diplomado en Eficiencia Energética</h1>
            <p>Consulta el programa, fechas y detalles de participación en el documento oficial.</p>
            <a
              href="/Boletinespdf/XIX_DIPLOMADO_EN_EFICIENCIA_ENERGETICA.pdf"
              download
              className="cta-button"
            >
              Descargar información
            </a>
          </div>
        </div>
      </section>

      <div className="hero-block">
        <HeroSlider slides={SLIDES} />
        <div className="hero-cta-container">
          <Link to="/contacto" className="cta-button">Contactar a PROFIME</Link>
        </div>
      </div>
      <hr className="separator" />

      <section className="part">
        <h2 className="section-title">Nuestra Historia</h2>
        <p className="section-subtitle">
          La única fundación dedicada exclusivamente a apoyar a los estudiantes de la Facultad
        </p>
        <div className="container-base">
          <div className="about-text">
            <h3>¿Quiénes Somos?</h3>
            <p>
              Un grupo de distinguidos egresados mostrando compromiso y disponibilidad correspondiendo a lo
              recibido de la Facultad de Ingeniería Mecánica y Eléctrica, en los aspectos tecnológicos,
              humanos y académicos.
            </p>
            <p>
              Nuestro objetivo es colaborar con la institución y sus alumnos, en diferentes estrategias y
              servicios, para seguir en la búsqueda de las metas de excelencia académica y desarrollo
              profesional.
            </p>
            <p>Para lograr el objetivo se creo una fundación en el año 2004.</p>
            <p>
              <strong>Somos la única Facultad de la UANL que cuenta con una fundación para apoyar a los alumnos.</strong>
            </p>
          </div>
        </div>
      </section>
      <hr className="separator" />

      <section className="part-gris" id="mision-vision">
        <div className="container-base">
          <h2 className="section-title">Misión y Visión</h2>
          <p className="section-subtitle">
            Conoce la misión y visión que guían el trabajo de la Fundación PROFIME.
          </p>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="icon icon-tabler icons-tabler-filled icon-tabler-current-location">
                  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                  <path d="M12 1a1 1 0 0 1 1 1v1.055a9.004 9.004 0 0 1 7.946 7.945h1.054a1 1 0 0 1 0 2h-1.055a9.004 9.004 0 0 1 -7.944 7.945l-.001 1.055a1 1 0 0 1 -2 0v-1.055a9.004 9.004 0 0 1 -7.945 -7.944l-1.055 -.001a1 1 0 0 1 0 -2h1.055a9.004 9.004 0 0 1 7.945 -7.945v-1.055a1 1 0 0 1 1 -1m0 4a7 7 0 1 0 0 14a7 7 0 0 0 0 -14m0 3a4 4 0 1 1 -4 4l.005 -.2a4 4 0 0 1 3.995 -3.8" />
                </svg>
              </div>
              <h3>Misión</h3>
              <p>
                Apoyar a la FIME de la UANL con recursos obtenidos a través de la impartición de cursos,
                seminarios, talleres, asesorías y donativos para realizar nuevos proyectos técnicos y de
                superación para sus estudiantes, así como Apoyar en los gastos para la movilidad a diferentes
                países de los estudiantes sobresalientes de bajos recursos y que hayan obtenido sus becas para
                continuar sus estudios.
              </p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                  <path d="M12 4c4.29 0 7.863 2.429 10.665 7.154l.22 .379l.045 .1l.03 .083l.014 .055l.014 .082l.011 .1v.11l-.014 .111a.992 .992 0 0 1 -.026 .11l-.039 .108l-.036 .075l-.016 .03c-2.764 4.836 -6.3 7.38 -10.555 7.499l-.313 .004c-4.396 0 -8.037 -2.549 -10.868 -7.504a1 1 0 0 1 0 -.992c2.831 -4.955 6.472 -7.504 10.868 -7.504zm0 5a3 3 0 1 0 0 6a3 3 0 0 0 0 -6z" />
                </svg>
              </div>
              <h3>Visión</h3>
              <p>
                Nuestra visión es "Ser una Fundación Líder y reconocida como una organización de excelencia,
                integrada por egresados de la Facultad de Ingeniería Mecánica y Eléctrica de la U.A.N.L
                distinguidos por su vocación de servicio y trayectoria profesional, aportando sus conocimientos
                y experiencias con la finalidad de apoyar a los estudiantes sobresalientes de recursos limitados
                que hayan obtenido sus becas en el extranjero".
              </p>
            </div>
          </div>
        </div>
      </section>
      <hr className="separator" />

      <section className="part" id="valores">
        <div className="container-base">
          <h2 className="section-title">Nuestros Valores</h2>
          <p className="section-subtitle">Principios fundamentales que guían nuestro trabajo y compromiso</p>
          <div className="values-grid">
            {VALUES.map((value) => (
              <div key={value.title} className="value-card">
                <div className="value-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <hr className="separator" />

      <section className="part-gris" id="estudiantes">
        <div className="container-base">
          <h2 className="section-title">Movilidad Estudiantil Internacional</h2>
          <p className="countries-intro">
            La Fundación PROFIME tiene como pilar impulsa activamente la movilidad estudiantil internacional,
            facilitando que nuestros alumnos enriquezcan su formación académica en prestigiosas instituciones
            alrededor del mundo.
          </p>
          <div className="countries-grid">
            {COUNTRIES.map((c) => (
              <div key={c.name} className="country-card">
                <img src={c.flag} className="country-flag" alt={`Bandera de ${c.name}`} loading="lazy" decoding="async" />
                <h4 className="country-name">{c.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>
      <hr className="separator" />

      <section className="part" id="aliados">
        <div className="allies-container">
          <h2 className="section-title">Nuestros Aliados Estratégicos</h2>
          <p className="section-subtitle">
            Colaboramos con empresas líderes para ofrecer mejores oportunidades a nuestros estudiantes
          </p>
          <div className="allies-logos">
            {[0, 1].map((slideIdx) => (
              <div key={slideIdx} className="allies-logos-slide" aria-hidden={slideIdx === 1}>
                {ALLIES.map((name) => (
                  <img
                    key={`${slideIdx}-${name}`}
                    src={`/images/aliados/${name}.png`}
                    alt={name}
                    loading="lazy"
                    decoding="async"
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
      <hr className="separator" />
    </>
  );
}
