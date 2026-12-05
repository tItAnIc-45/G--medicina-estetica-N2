import { Sparkles, Tag } from "lucide-react";
import { useLanguage } from "@/context/useLanguage";
import { PROMOTIONS } from "@/data/treatments";

/**
 * Paquetes promocionales del mes marcados explícitamente como referenciales / de ejemplo.
 */
export function Promotions({ onRequestEvaluation }) {
  const { t } = useLanguage();

  return (
    <section id="promociones" className="section section--sand">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <Tag size={14} aria-hidden="true" />
            {t.promotions.eyebrow}
          </span>
          <h2 className="section-title">{t.promotions.title}</h2>
          <p className="section-subtitle">{t.promotions.subtitle}</p>
        </div>

        <div className="promos-grid">
          {PROMOTIONS.map((promo) => {
            const override = t.promotions.items[promo.id];
            const title = override?.title || promo.title;
            const includes = override?.includes || promo.includes;
            const priceNote = override?.priceNote || promo.priceNote;

            return (
              <article key={promo.id} className="promo-card">
                <div className="promo-card__top">
                  <span className="promo-card__badge">
                    <Sparkles size={12} aria-hidden="true" />
                    {t.promotions.badge}
                  </span>
                  <h3 className="promo-card__title">{title}</h3>
                </div>

                <p className="promo-card__includes">{includes}</p>

                <div className="promo-card__bottom">
                  <div className="promo-card__price-box">
                    <span className="promo-card__price">{promo.price}</span>
                    <span className="promo-card__note">{priceNote}</span>
                  </div>

                  <button
                    type="button"
                    className="btn btn--primary btn--sm promo-card__cta"
                    onClick={() => onRequestEvaluation(`promo:${promo.id}`)}
                  >
                    {t.promotions.ctaBtn}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
