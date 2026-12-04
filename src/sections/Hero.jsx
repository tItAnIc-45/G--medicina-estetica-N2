import { ArrowRight, MessageCircle, ShieldCheck } from "lucide-react";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/siteConfig";

/**
 * Portada principal orientada a seguridad médica y resultados naturales.
 */
export function Hero() {
  const { hero } = SITE_CONFIG;

  return (
    <section id="inicio" className="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <span className="eyebrow">
            <ShieldCheck size={15} aria-hidden="true" />
            {hero.eyebrow}
          </span>

          <h1 className="hero__title">{hero.title}</h1>
          <p className="hero__subtitle">{hero.subtitle}</p>

          <div className="hero__actions">
            <a href="#evaluacion" className="btn btn--primary">
              {hero.primaryCta}
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline"
            >
              <MessageCircle size={17} aria-hidden="true" />
              {hero.secondaryCta}
            </a>
          </div>

          <div className="hero__stats" aria-label="Pilares de atención clínica">
            {hero.highlights.map((item) => (
              <div key={item.label} className="hero__stat-item">
                <span className="hero__stat-value">{item.value}</span>
                <span className="hero__stat-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero__media">
          <img
            src={hero.image}
            alt={hero.imageAlt}
            className="hero__img"
            width="800"
            height="600"
            loading="eager"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
