import { Sparkles, Tag } from "lucide-react";
import { PROMOTIONS } from "@/data/treatments";

/**
 * Paquetes promocionales del mes marcados explícitamente como referenciales / de ejemplo.
 */
export function Promotions({ onRequestEvaluation }) {
  return (
    <section id="promociones" className="section section--sand">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <Tag size={14} aria-hidden="true" />
            Promociones referenciales
          </span>
          <h2 className="section-title">Paquetes del mes (Valores de ejemplo)</h2>
          <p className="section-subtitle">
            Tarifas ilustrativas de demostración. Todo paquete se confirma únicamente
            tras la evaluación médica presencial.
          </p>
        </div>

        <div className="promos-grid">
          {PROMOTIONS.map((promo) => (
            <article key={promo.id} className="promo-card">
              <div className="promo-card__top">
                <span className="promo-card__badge">
                  <Sparkles size={12} aria-hidden="true" />
                  PACK DEL MES • OFERTA REFERENCIAL
                </span>
                <h3 className="promo-card__title">{promo.title}</h3>
              </div>

              <p className="promo-card__includes">{promo.includes}</p>

              <div className="promo-card__bottom">
                <div className="promo-card__price-box">
                  <span className="promo-card__price">{promo.price}</span>
                  <span className="promo-card__note">{promo.priceNote}</span>
                </div>

                <button
                  type="button"
                  className="btn btn--primary btn--sm promo-card__cta"
                  onClick={() =>
                    onRequestEvaluation(`Paquete: ${promo.title} (${promo.price})`)
                  }
                >
                  Consultar oferta
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
