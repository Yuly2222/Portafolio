/** Fondo de la portada: esquirlas rojas y líneas finas en diagonal. */
export default function HeroShards() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 900"
      preserveAspectRatio="none"
      className="absolute inset-0 h-full w-full"
    >
      <g fill="var(--rojo)" className="max-md:[transform:scale(.75,.55)]">
        <path d="M0 0H250L300 210L430 400L330 330L390 440L190 250L60 90L0 60Z" />
        <path d="M0 190L150 330L110 318L215 420L95 352L120 392L0 270Z" />
      </g>
      <g stroke="var(--hueso)" strokeWidth="1.5" vectorEffect="non-scaling-stroke">
        <path d="M0 330L1440 800" opacity=".7" />
        <path d="M130 900L1440 250" opacity=".9" />
        <path d="M0 200L1010 0" opacity=".45" />
      </g>
    </svg>
  );
}
