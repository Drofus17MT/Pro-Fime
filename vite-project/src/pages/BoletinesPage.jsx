import { useEffect, useRef, useState } from "react";
import PageHero from "../components/PageHero";
import data from "../data/boletines.json";

export default function BoletinesPage() {
  const [selectedFile, setSelectedFile] = useState(data.boletines[0].file);
  const [previewFile, setPreviewFile] = useState(null);
  const readerRef = useRef(null);
  const selected = data.boletines.find((b) => b.file === selectedFile);

  useEffect(() => {
    if (!previewFile || !window.matchMedia("(max-width: 900px)").matches) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    readerRef.current?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  }, [previewFile]);
  const selectedUrl = `/Boletinespdf/${selected.file}`;

  const showPreview = (bulletin) => {
    setSelectedFile(bulletin.file);
    setPreviewFile(bulletin.file);
  };

  return (
    <>
      <PageHero
        title="Boletines"
        subtitle="Actividades, logros y noticias de nuestra comunidad, mes a mes."
      />

      <section className="bulletin-archive" aria-labelledby="bulletin-archive-title">
        <div className="bulletin-archive-heading">
          <div>
            <p className="section-eyebrow">Archivo PROFIME</p>
            <h2 id="bulletin-archive-title">Publicaciones 2026</h2>
            <p>Consulta cada edición en pantalla o guárdala para leerla después.</p>
          </div>
          <p>{data.boletines.length} boletines disponibles</p>
        </div>

        <div className="bulletin-layout">
          <ol className="bulletin-list" aria-label="Boletines disponibles">
            {data.boletines.map((bulletin, index) => {
              const url = `/Boletinespdf/${bulletin.file}`;
              const isSelected = bulletin.file === selectedFile;
              const isPreviewing = bulletin.file === previewFile;

              return (
                <li
                  key={bulletin.file}
                  className={`bulletin-item${isSelected ? " is-selected" : ""}`}
                >
                  <div className="bulletin-item-heading">
                    <h3>{bulletin.month}</h3>
                    {index === 0 && <span>Edición más reciente</span>}
                  </div>
                  <div className="bulletin-item-actions">
                    <button
                      type="button"
                      className="bulletin-preview-button"
                      aria-controls="bulletin-reader"
                      aria-pressed={isPreviewing}
                      onClick={() => showPreview(bulletin)}
                    >
                      Vista previa
                    </button>
                    <a
                      className="bulletin-mobile-open"
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Abrir boletín de ${bulletin.month} en una pestaña nueva`}
                    >
                      Abrir PDF
                    </a>
                    <a href={url} download={bulletin.file}>
                      Descargar
                    </a>
                  </div>
                </li>
              );
            })}
          </ol>

          <aside
            id="bulletin-reader"
            ref={readerRef}
            className={`bulletin-reader${previewFile ? " has-preview" : ""}`}
            aria-label="Lector de boletines"
          >
            <div className="bulletin-reader-heading">
              <p className="section-eyebrow">Lectura en pantalla</p>
              <h2 aria-live="polite">{selected.month}</h2>
            </div>
            <div className="bulletin-reader-actions">
              <a href={selectedUrl} target="_blank" rel="noreferrer">
                Abrir en otra pestaña
              </a>
              <a href={selectedUrl} download={selected.file}>
                Descargar
              </a>
            </div>

            {previewFile ? (
              <iframe
                key={previewFile}
                src={`/Boletinespdf/${previewFile}`}
                className="bulletin-preview"
                title={`Vista previa del boletín ${selected.month}`}
                loading="lazy"
              />
            ) : (
              <div className="bulletin-reader-placeholder">
                <p>Carga sólo el boletín que quieres leer. Usa los controles del visor para cambiar de página y ampliar el texto.</p>
                <button type="button" onClick={() => showPreview(selected)}>
                  Mostrar vista previa
                </button>
              </div>
            )}
            <p className="bulletin-reader-help">
              Si el documento no aparece, ábrelo en otra pestaña. En celulares, usa «Abrir PDF» para una lectura más cómoda.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
