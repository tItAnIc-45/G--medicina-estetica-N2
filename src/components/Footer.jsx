import { BrandMark } from "@/components/BrandMark";
import { SocialLinks } from "@/components/SocialLinks";
import { SITE_CONFIG } from "@/data/siteConfig";

/**
 * Pie de página con enlaces funcionales a secciones reales, horarios,
 * datos ficticios señalados y espacio inferior reservado para el botón flotante.
 */
export function Footer() {
  const footerNav = [
    { label: "Inicio", href: "#inicio" },
    { label: "Catálogo de tratamientos", href: "#tratamientos" },
    { label: "Tu atención en 3 pasos", href: "#proceso" },
    { label: "Paquetes referenciales", href: "#promociones" },
    { label: "Staff médico", href: "#staff" },
    { label: "Preguntas frecuentes", href: "#faq" },
    { label: "Solicitud de evaluación (Demo)", href: "#evaluacion" },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <div className="footer__brand-row">
              <BrandMark className="footer__logo" />
              <div>
                <p className="footer__brand">{SITE_CONFIG.brand.name}</p>
                <p className="footer__tagline">{SITE_CONFIG.brand.tagline}</p>
              </div>
            </div>
            <p className="footer__text">{SITE_CONFIG.brand.demoNotice}</p>
            <p className="footer__text">
              <strong>Teléfono ({SITE_CONFIG.contact.dataDisclaimer}):</strong>{" "}
              {SITE_CONFIG.contact.phoneDisplay}
              <br />
              <strong>Correo ({SITE_CONFIG.contact.dataDisclaimer}):</strong>{" "}
              {SITE_CONFIG.contact.email}
            </p>
            <SocialLinks variant="footer" />
          </div>

          <div>
            <h2 className="footer__heading">Navegación</h2>
            <ul className="footer__links">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="footer__link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer__heading">Horarios y sede (Ejemplo)</h2>
            <ul className="footer__links">
              {SITE_CONFIG.hours.map((row) => (
                <li key={row.day} className="footer__text">
                  <strong>{row.day}:</strong> {row.time}
                </li>
              ))}
              <li className="footer__text">{SITE_CONFIG.contact.address}</li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            {SITE_CONFIG.brand.name} — Plantilla comercial Nivel 2 (Web Promocional Interactiva).
          </span>
          <span>
            Nota: No almacena historias clínicas ni confirma citas automáticamente.
          </span>
        </div>
      </div>
    </footer>
  );
}
