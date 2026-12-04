import { Tag } from "lucide-react";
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
              <div>
                <span className="badge">{promo.badge}</span>
              </div>
              <h3 className="promo-card__title">{promo.title}</h3>
              <p className="promo-card__includes">{promo.includes}</p>

              <div className="promo-card__price-box">
                <span className="promo-card__price">{promo.price}</span>
                <span className="promo-card__note">{promo.priceNote}</span>
              </div>

              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={() => onRequestEvaluation(promo.treatmentValue)}
              >
                Consultar paquete (Demo)
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
