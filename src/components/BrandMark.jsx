/**
 * Isotipo vectorial minimalista de Ahri Clinic (letra A estilizada + destello clínico).
 * Hereda colores desde variables.css para mantener contraste en modo claro, oscuro y footer.
 */
export function BrandMark({ className = "" }) {
  return (
    <svg
      viewBox="0 0 48 48"
      width="36"
      height="36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`brand-mark ${className}`.trim()}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="12"
        className="brand-mark__frame"
      />
      <path
        d="M14.5 35.5 L23.5 13.5 L32.5 35.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.8 28.5 Q23.5 24.8 29.2 28.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M35.5 10.5 L36.6 13.4 L39.5 14.5 L36.6 15.6 L35.5 18.5 L34.4 15.6 L31.5 14.5 L34.4 13.4 Z"
        className="brand-mark__accent"
      />
    </svg>
  );
}
