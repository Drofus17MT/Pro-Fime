// Port de js/extra/graficas.js (sitio legado) a un módulo inicializable y
// con cleanup para React: opera dentro de un contenedor y devuelve cleanup.
export function initGraficasAlumnados(root) {
  const barData = [
    { label: "Europa", value: 40 },
    { label: "EUA", value: 27 },
    { label: "Australia", value: 1 },
    { label: "Sudamérica", value: 6 },
    { label: "Otros países", value: 35 },
  ];
  const donutData = [
    { label: "Mujeres", value: 23, color: "rgba(255,140,220,0.9)" },
    { label: "Hombres", value: 86, color: "rgba(100,220,220,0.9)" },
  ];

  if (!root) return () => {};

  const q = (sel) => root.querySelector(sel);
  const tooltip = q("#tooltip");

  function setTooltipContent(label, detailText) {
    if (!tooltip) return;
    tooltip.textContent = "";

    const strong = document.createElement("strong");
    strong.textContent = label;

    const detail = document.createElement("div");
    detail.style.fontSize = "0.95rem";
    detail.style.marginTop = "4px";
    detail.textContent = detailText;

    tooltip.appendChild(strong);
    tooltip.appendChild(detail);
  }

  function showTooltip(label, detailText, x, y) {
    if (!tooltip) return;
    setTooltipContent(label, detailText);
    tooltip.style.left = x + 12 + "px";
    tooltip.style.top = y + 12 + "px";
    tooltip.style.opacity = "1";
    tooltip.style.transform = "translateY(0) scale(1)";
    tooltip.setAttribute("aria-hidden", "false");
  }

  function hideTooltip() {
    if (!tooltip) return;
    tooltip.style.opacity = "0";
    tooltip.style.transform = "translateY(-6px) scale(.96)";
    tooltip.setAttribute("aria-hidden", "true");
  }

  const grid = q("#bar-grid");
  const totalCountEl = q("#total-count");

  if (!grid || !totalCountEl) {
    console.warn("initGraficasAlumnados: no se encontraron #bar-grid / #total-count.");
    return () => {};
  }

  const cleanups = [];
  const on = (target, event, fn, opts) => {
    target.addEventListener(event, fn, opts);
    cleanups.push(() => target.removeEventListener(event, fn, opts));
  };

  const maxVal = Math.max(...barData.map((d) => d.value));
  const total = barData.reduce((s, d) => s + d.value, 0);
  totalCountEl.textContent = total;

  barData.forEach((d) => {
    const col = document.createElement("div");
    col.className = "bar";
    const barVisual = document.createElement("div");
    barVisual.className = "bar-visual";
    barVisual.style.height = "4px";
    barVisual.setAttribute("data-value", d.value);
    barVisual.setAttribute("data-label", d.label);

    const badge = document.createElement("div");
    badge.className = "value-badge";
    badge.textContent = d.value;

    const lbl = document.createElement("div");
    lbl.className = "label";
    lbl.textContent = d.label;

    col.appendChild(barVisual);
    col.appendChild(badge);
    col.appendChild(lbl);
    grid.appendChild(col);

    let hideTO;
    on(barVisual, "mouseenter", (e) => {
      const rect = e.target.getBoundingClientRect();
      showTooltip(d.label, `${d.value} alumnos`, rect.x + rect.width / 2, rect.y);
      badge.style.opacity = "1";
      badge.style.transform = "translateY(-6px)";
      clearTimeout(hideTO);
    });

    on(barVisual, "mousemove", (ev) =>
      showTooltip(d.label, `${d.value} alumnos`, ev.clientX, ev.clientY)
    );

    on(barVisual, "mouseleave", () => {
      hideTO = setTimeout(() => {
        hideTooltip();
        badge.style.opacity = "0";
        badge.style.transform = "translateY(-10px)";
      }, 120);
    });

    on(barVisual, "click", () => {
      root
        .querySelectorAll(".bar-visual")
        .forEach((b) => (b.style.outline = "none"));
      barVisual.style.outline = "4px solid rgba(0,140,90,0.12)";
    });
  });

  function animateBars() {
    const bars = Array.from(root.querySelectorAll(".bar-visual"));
    bars.forEach((bar, idx) => {
      const value = +bar.dataset.value;
      const pct = value / maxVal;
      const targetHeight = Math.max(10, Math.round(pct * 260)); // px

      setTimeout(() => {
        bar.style.height = targetHeight + "px";

        const badge = bar.parentElement?.querySelector(".value-badge");
        if (badge) {
          badge.style.opacity = "1";
          badge.style.transform = "translateY(-8px)";
        }
      }, 120 * idx);
    });
  }

  const rafId = requestAnimationFrame(() => setTimeout(animateBars, 200));

  // Gráfico de dona
  const svg = q("#donut");
  if (svg) {
    const g = svg.querySelector("g");
    const radiusOuter = 90;
    const radiusInner = 50;

    function polarToCartesian(cx, cy, radius, angleInDegrees) {
      const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
      return {
        x: cx + radius * Math.cos(angleInRadians),
        y: cy + radius * Math.sin(angleInRadians),
      };
    }
    function describeArc(x, y, radius, startAngle, endAngle) {
      const start = polarToCartesian(x, y, radius, endAngle);
      const end = polarToCartesian(x, y, radius, startAngle);
      const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
      return [
        "M", start.x, start.y,
        "A", radius, radius, 0, largeArcFlag, 0, end.x, end.y,
      ].join(" ");
    }

    const donutTotal = donutData.reduce((s, d) => s + d.value, 0);

    let startAngle = 0;
    donutData.forEach((slice) => {
      const sliceAngle = (slice.value / donutTotal) * 360;
      const endAngle = startAngle + sliceAngle;

      const arcGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");

      const d = describeArc(0, 0, radiusOuter, startAngle, endAngle);
      path.setAttribute("d", d);
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", slice.color);
      path.setAttribute("stroke-width", radiusOuter - radiusInner);
      path.setAttribute("stroke-linecap", "round");
      path.setAttribute("filter", "url(#softShadow)");
      path.setAttribute("data-perc", ((slice.value / donutTotal) * 100).toFixed(1));
      path.style.opacity = "0.98";
      arcGroup.appendChild(path);

      const hit = document.createElementNS("http://www.w3.org/2000/svg", "path");
      hit.setAttribute("d", d);
      hit.setAttribute("fill", "none");
      hit.setAttribute("stroke", "transparent");
      hit.setAttribute("stroke-width", radiusOuter - radiusInner + 10);
      hit.style.cursor = "pointer";
      arcGroup.appendChild(hit);

      on(hit, "mouseenter", (ev) => {
        const pct = ((slice.value / donutTotal) * 100).toFixed(1);
        showTooltip(slice.label, `${slice.value} (${pct}%)`, ev.clientX, ev.clientY);
        hit.style.opacity = "0.85";
      });
      on(hit, "mousemove", (ev) => {
        const pct = ((slice.value / donutTotal) * 100).toFixed(1);
        showTooltip(slice.label, `${slice.value} (${pct}%)`, ev.clientX, ev.clientY);
      });
      on(hit, "mouseleave", hideTooltip);

      g.appendChild(arcGroup);
      startAngle = endAngle;
    });

    // Animación de la dona
    const paths = Array.from(svg.querySelectorAll("path")).filter(
      (p) => p.getAttribute("stroke") !== "transparent"
    );
    paths.forEach((p, idx) => {
      const len = p.getTotalLength
        ? p.getTotalLength()
        : 2 * Math.PI * radiusOuter * (p.getAttribute("data-perc") / 100);
      p.style.strokeDasharray = len + " " + len;
      p.style.strokeDashoffset = len;
      p.style.transition =
        "stroke-dashoffset 700ms cubic-bezier(.2,.9,.3,1) " + idx * 120 + "ms";
      requestAnimationFrame(() => (p.style.strokeDashoffset = "0"));
    });

    const hole = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    hole.setAttribute("r", radiusInner);
    hole.setAttribute("fill", "#fff");
    hole.setAttribute("cx", 0);
    hole.setAttribute("cy", 0);
    hole.style.transition = "r 500ms cubic-bezier(.2,.9,.3,1)";
    g.appendChild(hole);

    const centerText = document.createElementNS("http://www.w3.org/2000/svg", "text");
    centerText.setAttribute("x", 0);
    centerText.setAttribute("y", 6);
    centerText.setAttribute("text-anchor", "middle");
    centerText.setAttribute("font-size", "18");
    centerText.setAttribute("font-weight", "700");
    centerText.setAttribute("fill", "#24323a");
    centerText.textContent = donutTotal + " total";
    centerText.style.opacity = "0";
    centerText.style.transition = "opacity 400ms 500ms";
    g.appendChild(centerText);

    requestAnimationFrame(() => {
      hole.setAttribute("r", radiusInner);
      centerText.style.opacity = "1";
    });
  }

  const liveTotal = document.createElement("div");
  liveTotal.setAttribute("aria-live", "polite");
  liveTotal.style.position = "absolute";
  liveTotal.style.left = "-9999px";
  liveTotal.textContent = `Total de alumnos: ${total}. Mujeres ${donutData[0].value}, Hombres ${donutData[1].value}.`;
  document.body.appendChild(liveTotal);

  on(window, "scroll", hideTooltip);
  on(window, "click", (e) => {
    if (!e.target.closest(".bar") && !e.target.closest("#donut")) hideTooltip();
  });

  return () => {
    cancelAnimationFrame(rafId);
    cleanups.forEach((fn) => fn());
    liveTotal.remove();
    grid.textContent = "";
    if (svg) {
      const g = svg.querySelector("g");
      if (g) g.textContent = "";
    }
  };
}
