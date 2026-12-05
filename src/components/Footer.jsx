import { useState } from "react";
import { BookOpen } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { Modal } from "@/components/Modal";
import { SocialLinks } from "@/components/SocialLinks";
import { useLanguage } from "@/context/useLanguage";
import { SITE_CONFIG } from "@/data/siteConfig";

/**
 * Pie de página con enlaces funcionales a secciones reales, horarios,
 * redes sociales, Libro de Reclamaciones demo y espacio inferior reservado.
 */
export function Footer() {
  const { t } = useLanguage();
  const [complaintsModalOpen, setComplaintsModalOpen] = useState(false);

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <div className="footer__brand-row">
              <BrandMark className="footer__logo" />
              <div>
                <p className="footer__brand">{t.brand.name}</p>
                <p className="footer__tagline">{t.brand.tagline}</p>
              </div>
            </div>
            <p className="footer__text">{t.brand.demoNotice}</p>
            <p className="footer__text">
              <strong>
                {t.footer.phoneLabel} ({t.brand.dataDisclaimer}):
              </strong>{" "}
              {SITE_CONFIG.contact.phoneDisplay}
              <br />
              <strong>
                {t.footer.emailLabel} ({t.brand.dataDisclaimer}):
              </strong>{" "}
              {SITE_CONFIG.contact.email}
            </p>
            <SocialLinks variant="footer" />
          </div>

          <div>
            <h2 className="footer__heading">{t.footer.navHeading}</h2>
            <ul className="footer__links">
              {t.footer.navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="footer__link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer__heading">{t.footer.hoursHeading}</h2>
            <ul className="footer__links">
              {t.faqLocation.hours.map((row) => (
                <li key={row.day} className="footer__text">
                  <strong>{row.day}:</strong> {row.time}
                </li>
              ))}
              <li className="footer__text">{t.faqLocation.address}</li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <div className="footer__bottom-meta">
            <span>{t.footer.bottomTitle}</span>
            <span>{t.footer.bottomNote}</span>
          </div>

          <button
            type="button"
            className="footer__legal-btn"
            onClick={() => setComplaintsModalOpen(true)}
          >
            <BookOpen size={15} aria-hidden="true" />
            <span>{t.complaintsBook.buttonLabel}</span>
          </button>
        </div>
      </div>

      <Modal
        isOpen={complaintsModalOpen}
        onClose={() => setComplaintsModalOpen(false)}
        title={t.complaintsBook.title}
        footer={
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={() => setComplaintsModalOpen(false)}
          >
            {t.complaintsBook.closeBtn}
          </button>
        }
      >
        <p className="badge">{t.complaintsBook.badge}</p>
        {t.complaintsBook.sections.map((section) => (
          <div key={section.heading} className="modal-block">
            <h4 className="modal-block__heading">{section.heading}</h4>
            <p className="modal-block__text">{section.body}</p>
          </div>
        ))}
      </Modal>
    </footer>
  );
}
