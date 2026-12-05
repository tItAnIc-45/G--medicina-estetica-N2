import { useState } from "react";
import { ChevronDown, Clock, Hand, HelpCircle, Lock, Mail, MapPin, Phone } from "lucide-react";
import { SocialLinks } from "@/components/SocialLinks";
import { FAQ_ITEMS } from "@/data/faq";
import { SITE_CONFIG } from "@/data/siteConfig";

/**
 * Acordeón de Preguntas Frecuentes, horarios de atención y tarjeta de sede ficticia.
 */
export function FaqLocation() {
  const [openFaqId, setOpenFaqId] = useState(FAQ_ITEMS[0]?.id || null);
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
            Información práctica
          </span>
          <h2 className="section-title">Preguntas frecuentes, horarios y sede</h2>
          <p className="section-subtitle">
            Respuestas claras sobre nuestra modalidad de evaluación médica y datos de
            contacto referenciales.
          </p>
        </div>

        <div className="faq-location-grid">
          <div className="faq-list">
            {FAQ_ITEMS.map((item) => {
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

          <aside className="location-card" aria-label="Horarios y ubicación referencial">
            <h3 className="location-card__title">Sede y horarios (Ejemplo)</h3>

            <div className="location-card__row">
              <MapPin size={18} className="location-card__icon" aria-hidden="true" />
              <div>
                <strong>{SITE_CONFIG.contact.address}</strong>
                <div>{SITE_CONFIG.contact.coverageNote}</div>
              </div>
            </div>

            <div className="location-card__row">
              <Phone size={18} className="location-card__icon" aria-hidden="true" />
              <span>
                {SITE_CONFIG.contact.phoneDisplay} ({SITE_CONFIG.contact.dataDisclaimer})
              </span>
            </div>

            <div className="location-card__row">
              <Mail size={18} className="location-card__icon" aria-hidden="true" />
              <span>
                {SITE_CONFIG.contact.email} ({SITE_CONFIG.contact.dataDisclaimer})
              </span>
            </div>

            <SocialLinks />

            <div>
              <div className="location-card__row" style={{ marginBottom: "0.5rem" }}>
                <Clock size={18} className="location-card__icon" aria-hidden="true" />
                <strong>Horarios de atención referenciales</strong>
              </div>
              <ul className="hours-list">
                {SITE_CONFIG.hours.map((row) => (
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
                    title="Mapa referencial de ubicación en Lima"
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
                        Toca para interactuar con el mapa
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="location-map__lock-btn"
                      onClick={() => setIsMapInteractive(false)}
                    >
                      <Lock size={13} aria-hidden="true" />
                      Bloquear mapa
                    </button>
                  )}
                </div>
                {SITE_CONFIG.contact.mapReferenceNote ? (
                  <p className="location-map__note">
                    {SITE_CONFIG.contact.mapReferenceNote}
                  </p>
                ) : null}
              </div>
            ) : null}
          </aside>
        </div>
      </div>
    </section>
  );
}
