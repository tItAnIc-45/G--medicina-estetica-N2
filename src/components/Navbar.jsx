import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, MessageCircle, Moon, Sun, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/siteConfig";

/**
 * Barra de navegación superior con soporte desktop, selector de tema claro/oscuro
 * y menú hamburguesa móvil con desplegables suaves y botón claro para cerrar.
 */
export function Navbar({ theme, onToggleTheme, onNavigateCategory }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileSubmenu, setOpenMobileSubmenu] = useState(true);
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);

  const headerRef = useRef(null);
  const progressBarRef = useRef(null);
  const dropdownRef = useRef(null);
  const closeTimerRef = useRef(null);
  const hoverOpenedAtRef = useRef(0);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleDropdownMouseEnter = () => {
    clearCloseTimer();
    if (!desktopDropdownOpen) {
      hoverOpenedAtRef.current = Date.now();
      setDesktopDropdownOpen(true);
    }
  };

  const handleDropdownMouseLeave = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setDesktopDropdownOpen(false);
    }, 150);
  };

  const handleDropdownButtonClick = () => {
    clearCloseTimer();
    if (Date.now() - hoverOpenedAtRef.current < 350) {
      return;
    }
    setDesktopDropdownOpen((prev) => !prev);
  };

  useEffect(() => {
    return () => clearCloseTimer();
  }, []);

  useEffect(() => {
    if (!desktopDropdownOpen) return undefined;

    const handlePointerDown = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        clearCloseTimer();
        setDesktopDropdownOpen(false);
      }
    };

    const handleEsc = (event) => {
      if (event.key === "Escape") {
        clearCloseTimer();
        setDesktopDropdownOpen(false);
      }
    };

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleEsc);
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleEsc);
    };
  }, [desktopDropdownOpen]);

  useEffect(() => {
    let rafId = null;

    const updateProgress = () => {
      rafId = null;
      const bar = progressBarRef.current;
      if (!bar) return;

      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
      const clamped = Math.min(1, Math.max(0, ratio));
      bar.style.transform = `scaleX(${clamped})`;
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const handleEsc = (event) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [mobileOpen]);

  const handleNavigate = (href, categoryFilter) => {
    clearCloseTimer();
    setMobileOpen(false);
    setDesktopDropdownOpen(false);

    if (categoryFilter && onNavigateCategory) {
      onNavigateCategory(categoryFilter);
      return;
    }

    if (!href) return;

    if (href === "#inicio") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const target = document.querySelector(href);
    if (target) {
      const headerHeight = headerRef.current?.offsetHeight || 70;
      const offset = headerHeight + 12;
      const targetTop = Math.max(
        0,
        target.getBoundingClientRect().top + window.scrollY - offset,
      );
      window.scrollTo({ top: targetTop, behavior: "smooth" });
    }
  };

  return (
    <>
      <div className="demo-ribbon">
        <strong>{SITE_CONFIG.brand.demoBadge}</strong> — Contenido y datos de ejemplo editables
      </div>

      <header ref={headerRef} className="navbar">
        <div className="navbar__progress" aria-hidden="true">
          <div ref={progressBarRef} className="navbar__progress-bar" />
        </div>
        <div className="container navbar__inner">
          <a
            href="#inicio"
            className="navbar__brand"
            onClick={(event) => {
              event.preventDefault();
              handleNavigate("#inicio");
            }}
          >
            <BrandMark className="navbar__logo" />
            <span className="navbar__brand-text">
              <span className="navbar__name">{SITE_CONFIG.brand.name}</span>
              <span className="navbar__tagline">{SITE_CONFIG.brand.tagline}</span>
            </span>
          </a>

          <nav className="navbar__nav" aria-label="Navegación principal">
            {SITE_CONFIG.navigation.map((item) =>
              item.children ? (
                <div
                  key={item.id}
                  ref={dropdownRef}
                  className="navbar__dropdown"
                  onMouseEnter={handleDropdownMouseEnter}
                  onMouseLeave={handleDropdownMouseLeave}
                >
                  <button
                    type="button"
                    className="navbar__link"
                    aria-expanded={desktopDropdownOpen}
                    onClick={handleDropdownButtonClick}
                  >
                    {item.label}
                    <ChevronDown size={15} aria-hidden="true" />
                  </button>
                  {desktopDropdownOpen ? (
                    <div className="navbar__dropdown-menu" role="menu">
                      {item.children.map((sub) => (
                        <button
                          key={sub.label}
                          type="button"
                          role="menuitem"
                          className="navbar__dropdown-item"
                          onClick={() => handleNavigate(sub.href, sub.categoryFilter)}
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>
              ) : (
                <a
                  key={item.id}
                  href={item.href}
                  className="navbar__link"
                  onClick={(event) => {
                    event.preventDefault();
                    handleNavigate(item.href);
                  }}
                >
                  {item.label}
                </a>
              ),
            )}
          </nav>

          <div className="navbar__actions">
            <button
              type="button"
              className="icon-btn"
              onClick={onToggleTheme}
              aria-label={
                theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
              }
              title={theme === "dark" ? "Modo claro" : "Modo oscuro"}
            >
              {theme === "dark" ? (
                <Sun size={18} aria-hidden="true" />
              ) : (
                <Moon size={18} aria-hidden="true" />
              )}
            </button>

            <a
              href="#evaluacion"
              className="btn btn--primary btn--sm navbar__cta"
              onClick={(event) => {
                event.preventDefault();
                handleNavigate("#evaluacion");
              }}
            >
              Solicitar evaluación
            </a>

            <button
              type="button"
              className="icon-btn navbar__hamburger"
              aria-label="Abrir menú de navegación"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-backdrop ${mobileOpen ? "mobile-backdrop--open" : ""}`}
        aria-hidden={!mobileOpen}
        onClick={() => setMobileOpen(false)}
      />

      <aside
        id="mobile-navigation-drawer"
        className={`mobile-drawer ${mobileOpen ? "mobile-drawer--open" : ""}`}
        aria-label="Menú móvil"
        aria-hidden={!mobileOpen}
      >
        <div className="mobile-drawer__header">
          <span className="mobile-drawer__title">{SITE_CONFIG.brand.shortName} • Menú</span>
          <button
            type="button"
            className="mobile-drawer__close"
            onClick={() => setMobileOpen(false)}
          >
            <X size={16} aria-hidden="true" />
            Cerrar
          </button>
        </div>

        <ul className="mobile-drawer__list">
          {SITE_CONFIG.navigation.map((item) => (
            <li key={item.id}>
              {item.children ? (
                <>
                  <button
                    type="button"
                    className="mobile-drawer__subtrigger"
                    aria-expanded={openMobileSubmenu}
                    onClick={() => setOpenMobileSubmenu((prev) => !prev)}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      size={16}
                      aria-hidden="true"
                      className={`faq-item__icon ${
                        openMobileSubmenu ? "faq-item__icon--open" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`mobile-drawer__submenu ${
                      openMobileSubmenu ? "mobile-drawer__submenu--open" : ""
                    }`}
                  >
                    <div className="mobile-drawer__submenu-inner">
                      {item.children.map((sub) => (
                        <button
                          key={sub.label}
                          type="button"
                          className="mobile-drawer__sublink"
                          onClick={() => handleNavigate(sub.href, sub.categoryFilter)}
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <a
                  href={item.href}
                  className="mobile-drawer__link"
                  onClick={(event) => {
                    event.preventDefault();
                    handleNavigate(item.href);
                  }}
                >
                  {item.label}
                </a>
              )}
            </li>
          ))}
        </ul>

        <div className="mobile-drawer__footer">
          <a
            href="#evaluacion"
            className="btn btn--primary"
            onClick={(event) => {
              event.preventDefault();
              handleNavigate("#evaluacion");
            }}
          >
            Solicitar evaluación (Demo)
          </a>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--whatsapp"
          >
            <MessageCircle size={17} aria-hidden="true" />
            WhatsApp (Ejemplo)
          </a>
        </div>
      </aside>
    </>
  );
}
