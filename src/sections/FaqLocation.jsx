import { useState } from "react";
import {
  ChevronDown,
  Clock,
  Hand,
  HelpCircle,
  Lock,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { SocialLinks } from "@/components/SocialLinks";
import { useLanguage } from "@/context/useLanguage";
import { FAQ_ITEMS } from "@/data/faq";
import { SITE_CONFIG } from "@/data/siteConfig";

/**
 * Acordeón de Preguntas Frecuentes, horarios de atención y tarjeta de sede ficticia.
 */
export function FaqLocation() {
  const { t } = useLanguage();
  const faqList = t.faqLocation.faqs.length > 0 ? t.faqLocation.faqs : FAQ_ITEMS;

  const [openFaqId, setOpenFaqId] = useState(faqList[0]?.id || null);
  const [isMapInteractive, setIsMapInteractive] = useState(false);

  const toggleFaq = (id) => {
    setOpenFaqId((current) => (current === id ? null : id));
  };

  return (
    <section id="faq" className="section section--sand">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <HelpCircle size={14} aria-hidden="true" />
            {t.faqLocation.eyebrow}
          </span>
          <h2 className="section-title">{t.faqLocation.title}</h2>
          <p className="section-subtitle">{t.faqLocation.subtitle}</p>
        </div>

        <div className="faq-location-grid">
          <div className="faq-list">
            {faqList.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <article key={item.id} className="faq-item">
                  <button
                    type="button"
                    className="faq-item__trigger"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(item.id)}
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className={`faq-item__icon ${isOpen ? "faq-item__icon--open" : ""}`}
                    />
                  </button>

                  <div
                    className={`faq-item__panel ${isOpen ? "faq-item__panel--open" : ""}`}
                  >
                    <div className="faq-item__answer-wrap">
                      <p className="faq-item__answer">{item.answer}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="location-card" aria-label={t.faqLocation.locationAria}>
            <h3 className="location-card__title">{t.faqLocation.locationTitle}</h3>

            <div className="location-card__row">
              <MapPin size={18} className="location-card__icon" aria-hidden="true" />
              <div>
                <strong>{t.faqLocation.address}</strong>
                <div>{t.faqLocation.coverageNote}</div>
              </div>
            </div>

            <div className="location-card__row">
              <Phone size={18} className="location-card__icon" aria-hidden="true" />
              <span>
                {SITE_CONFIG.contact.phoneDisplay} ({t.brand.dataDisclaimer})
              </span>
            </div>

            <div className="location-card__row">
              <Mail size={18} className="location-card__icon" aria-hidden="true" />
              <span>
                {SITE_CONFIG.contact.email} ({t.brand.dataDisclaimer})
              </span>
            </div>

            <SocialLinks />

            <div>
              <div className="location-card__row" style={{ marginBottom: "0.5rem" }}>
                <Clock size={18} className="location-card__icon" aria-hidden="true" />
                <strong>{t.faqLocation.hoursHeading}</strong>
              </div>
              <ul className="hours-list">
                {t.faqLocation.hours.map((row) => (
                  <li key={row.day} className="hours-list__item">
                    <span>{row.day}</span>
                    <span>{row.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            {SITE_CONFIG.contact.mapEmbedUrl ? (
              <div className="location-map">
                <div className="location-map__frame-wrap">
                  <iframe
                    src={SITE_CONFIG.contact.mapEmbedUrl}
                    title={t.faqLocation.mapTitle}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className={`location-map__iframe ${
                      isMapInteractive ? "location-map__iframe--active" : ""
                    }`}
                  />
                  {!isMapInteractive ? (
                    <div className="location-map__overlay">
                      <button
                        type="button"
                        className="btn btn--primary btn--sm location-map__unlock-btn"
                        onClick={() => setIsMapInteractive(true)}
                      >
                        <Hand size={15} aria-hidden="true" />
                        {t.faqLocation.mapUnlockBtn}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="location-map__lock-btn"
                      onClick={() => setIsMapInteractive(false)}
                    >
                      <Lock size={13} aria-hidden="true" />
                      {t.faqLocation.mapLockBtn}
                    </button>
                  )}
                </div>
                <p className="location-map__note">{t.faqLocation.mapReferenceNote}</p>
              </div>
            ) : null}
          </aside>
        </div>
      </div>
    </section>
  );
}
