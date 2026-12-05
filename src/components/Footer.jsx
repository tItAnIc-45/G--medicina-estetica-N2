import { useState } from "react";
import { BookOpen } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { Modal } from "@/components/Modal";
import { SocialLinks } from "@/components/SocialLinks";
import { SITE_CONFIG } from "@/data/siteConfig";

/**
 * Pie de página con enlaces funcionales a secciones reales, horarios,
 * redes sociales, Libro de Reclamaciones demo y espacio inferior reservado.
 */
export function Footer() {
  const [complaintsModalOpen, setComplaintsModalOpen] = useState(false);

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
          <div className="footer__bottom-meta">
            <span>
              {SITE_CONFIG.brand.name} — Plantilla comercial Nivel 2 (Web Promocional
              Interactiva).
            </span>
            <span>
              Nota: No almacena historias clínicas ni confirma citas automáticamente.
            </span>
          </div>

          <button
            type="button"
            className="footer__legal-btn"
            onClick={() => setComplaintsModalOpen(true)}
          >
            <BookOpen size={15} aria-hidden="true" />
            <span>{SITE_CONFIG.complaintsBook.buttonLabel}</span>
          </button>
        </div>
      </div>

      <Modal
        isOpen={complaintsModalOpen}
        onClose={() => setComplaintsModalOpen(false)}
        title={SITE_CONFIG.complaintsBook.title}
        footer={
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={() => setComplaintsModalOpen(false)}
          >
            Entendido
          </button>
        }
      >
        <p className="badge">{SITE_CONFIG.complaintsBook.badge}</p>
        {SITE_CONFIG.complaintsBook.sections.map((section) => (
          <div key={section.heading} className="modal-block">
            <h4 className="modal-block__heading">{section.heading}</h4>
            <p className="modal-block__text">{section.body}</p>
          </div>
        ))}
      </Modal>
    </footer>
  );
}
