import { ClipboardCheck } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";

/**
 * Bloque "Tu Atención en 3 Pasos" (Antes, Durante y Después).
 */
export function ProcessSteps() {
  return (
    <section id="proceso" className="section">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="eyebrow">
            <ClipboardCheck size={14} aria-hidden="true" />
            Proceso clínico
          </span>
          <h2 className="section-title">Tu atención en 3 pasos</h2>
          <p className="section-subtitle">
            Cuidamos cada etapa antes, durante y después de tu procedimiento para
            priorizar tu seguridad médica.
          </p>
        </div>

        <div className="steps-grid">
          {SITE_CONFIG.processSteps.map((item) => (
            <article key={item.step} className="step-card">
              <div className="step-card__top">
                <span className="step-card__number">{item.step}</span>
                <span className="badge badge--sage">{item.phase}</span>
              </div>
              <h3 className="step-card__title">{item.title}</h3>
              <p className="step-card__desc">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
