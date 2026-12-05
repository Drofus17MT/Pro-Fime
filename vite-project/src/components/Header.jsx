import { useCallback, useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";

const NAV_ITEMS = [
  {
    label: "Acerca de",
    children: [
      { label: "Consejo Directivo", to: "/consejo-directivo" },
      { label: "Historial de Presidentes", to: "/historial-de-presidentes" },
    ],
  },
  {
    label: "Logros",
    children: [
      { label: "Logros de la Fundación", to: "/logros" },
      { label: "Alumnos Beneficiados", to: "/alumnos-beneficiados" },
    ],
  },
  {
    label: "Diplomados",
    children: [
      { label: "4° Diplomado PROFIME", to: "/diplomado/4" },
      { label: "17° Diplomado PROFIME", to: "/diplomado/17" },
      { label: "18° Diplomado PROFIME", to: "/diplomado/18" },
    ],
  },
  { label: "Eventos", to: "/eventos" },
  { label: "Boletines", to: "/boletines" },
  {
    label: "Galería",
    children: [
      { label: "Generaciones", to: "/generaciones" },
      { label: "Becados", to: "/becados" },
    ],
  },
  {
    label: "Donativo",
    children: [
      { label: "Realizar Donativo", to: "/donar" },
      { label: "Historial de Donaciones", to: "/historial-de-donaciones" },
    ],
  },
  { label: "Contacto", to: "/contacto" },
];

const menuId = (label) => `menu-${label.toLowerCase().replaceAll(" ", "-")}`;

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark-mode"));
  const [logoOpacity, setLogoOpacity] = useState(1);
  const logoTimer = useRef(null);

  const closeNavigation = useCallback(() => {
    setMenuOpen(false);
    setOpenDropdown(null);
  }, []);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const dark = document.documentElement.classList.contains("dark-mode");
      clearTimeout(logoTimer.current);
      setLogoOpacity(0);
      logoTimer.current = setTimeout(() => {
        setIsDark(dark);
        setLogoOpacity(1);
      }, 180);
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => {
      observer.disconnect();
      clearTimeout(logoTimer.current);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") closeNavigation();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [closeNavigation]);

  useEffect(() => {
    const header = document.getElementById("header");
    if (!header) return undefined;
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header id="header" className={menuOpen ? "menu-open" : undefined}>
      <nav aria-label="Navegación principal">
        <Link to="/" className="logo-link" aria-label="Ir al inicio de Fundación PROFIME" onClick={closeNavigation}>
          <img
            src={isDark ? "/images/logos/logo_profime_oscuro.png" : "/images/logos/logo_profime_claro.png"}
            alt="Fundación PROFIME"
            className="logo-img"
            style={{ opacity: logoOpacity }}
            width="797"
            height="378"
          />
        </Link>

        <button
          className={`hamburger${menuOpen ? " active" : ""}`}
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          <span /><span /><span />
        </button>

        {menuOpen && <div className="nav-overlay visible" onClick={closeNavigation} aria-hidden="true" />}

        <div id="main-navigation" className={`nav-right${menuOpen ? " open" : ""}`}>
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => {
              const isOpen = openDropdown === item.label;
              return (
                <li key={item.label} className={item.children ? `dropdown${isOpen ? " open" : ""}` : undefined}>
                  {item.children ? (
                    <>
                      <button
                        className="nav-dropdown-trigger"
                        type="button"
                        onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                        aria-expanded={isOpen}
                        aria-controls={menuId(item.label)}
                        aria-haspopup="true"
                      >
                        {item.label}
                        <span className="arrow" aria-hidden="true">▾</span>
                      </button>
                      <ul id={menuId(item.label)} className="dropdown-menu">
                        {item.children.map((child) => (
                          <li key={child.to}>
                            <NavLink to={child.to} onClick={closeNavigation}>
                              {child.label}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <NavLink to={item.to} onClick={closeNavigation}>
                      {item.label}
                    </NavLink>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </header>
  );
}
