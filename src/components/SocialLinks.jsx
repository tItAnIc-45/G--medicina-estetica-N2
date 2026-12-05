import { useLanguage } from "@/context/useLanguage";
import { SITE_CONFIG } from "@/data/siteConfig";

function SocialIcon({ id }) {
  if (id === "instagram") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="5"
          stroke="currentColor"
          strokeWidth="1.9"
        />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.9" />
        <circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" />
      </svg>
    );
  }

  if (id === "facebook") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v3H6v4h3v5h4v-5h3.2l.8-4H13V9c0-.6.4-1 1-1Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M14 4v10.2a3.8 3.8 0 1 1-3-3.7V7.2a7 7 0 1 0 6.5 7V8.6c1.1.8 2.4 1.3 3.8 1.4V6.6c-1.8-.2-3.3-1.2-4.1-2.6H14Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Fila horizontal compacta de redes sociales referenciales solo con ícono.
 */
export function SocialLinks({ variant = "surface" }) {
  const { t } = useLanguage();
  const links = SITE_CONFIG.contact.socialLinks || [];
  if (links.length === 0) return null;

  return (
    <div
      className={`social-links ${variant === "footer" ? "social-links--footer" : ""}`}
      aria-label={t.faqLocation.socialAria}
    >
      {links.map((item) => (
        <a
          key={item.id}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="social-links__item"
          aria-label={`${item.label} (${item.handle} • ${t.faqLocation.socialTooltipSuffix})`}
          title={`${item.label}: ${item.handle} (${t.faqLocation.socialTooltipSuffix})`}
        >
          <SocialIcon id={item.id} />
        </a>
      ))}
    </div>
  );
}
