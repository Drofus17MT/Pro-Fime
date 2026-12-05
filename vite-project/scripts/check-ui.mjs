import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

const root = fileURLToPath(new URL("../", import.meta.url));
const server = await createServer({
  root,
  logLevel: "silent",
  appType: "custom",
  server: { middlewareMode: true },
});

const tests = [];
const test = (name, run) => tests.push({ name, run });

try {
  const { default: EventoSection } = await server.ssrLoadModule("/src/components/EventoSection.jsx");
  const { default: BoletinesPage } = await server.ssrLoadModule("/src/pages/BoletinesPage.jsx");
  const { default: ConsejoDirectivoPage } = await server.ssrLoadModule("/src/pages/ConsejoDirectivoPage.jsx");
  const images = [{ src: "/images/evento.webp", alt: "Asistentes al evento" }];
  const eventHtml = renderToStaticMarkup(
    React.createElement(EventoSection, {
      title: "Evento de prueba",
      description: "Descripción",
      images,
      imageLayout: "scroll",
    }),
  );
  const bulletinsHtml = renderToStaticMarkup(React.createElement(BoletinesPage));
  const councilHtml = renderToStaticMarkup(React.createElement(ConsejoDirectivoPage));

  test("El carrusel usa un marco propio, no el contenedor descentrado de Aliados", () => {
    assert.match(eventHtml, /class="eventos-carousel"/);
    assert.doesNotMatch(eventHtml, /allies-logos/);
  });

  test("La copia del bucle no duplica las imágenes para lectores de pantalla", () => {
    const slides = eventHtml.match(/<div class="eventos-img-slide"[^>]*>/g) ?? [];
    assert.equal(slides.length, 2);
    assert.doesNotMatch(slides[0], /aria-hidden/);
    assert.match(slides[1], /aria-hidden="true"/);
  });

  test("El lector vacío ofrece solamente Cargar boletín, sin las ayudas retiradas", () => {
    assert.match(bulletinsHtml, /<button type="button">Cargar boletín<\/button>/);
    assert.doesNotMatch(bulletinsHtml, /Carga sólo el boletín/);
    assert.doesNotMatch(bulletinsHtml, /Si el documento no aparece/);
    assert.doesNotMatch(bulletinsHtml, /Mostrar vista previa/);
  });

  test("Consejo Directivo usa el separador adaptable al tema, sin la franja fija de 80 px", () => {
    assert.match(councilHtml, /<hr class="separator"\/>/);
    assert.doesNotMatch(councilHtml, /height:80px|#e8eaec/);
  });

  let failures = 0;
  for (const { name, run } of tests) {
    try {
      run();
      console.log(`PASS ${name}`);
    } catch (error) {
      failures += 1;
      console.error(`FAIL ${name}\n${error.message}`);
    }
  }
  assert.equal(failures, 0, `${failures} comprobaciones fallaron`);
} finally {
  await server.close();
}
