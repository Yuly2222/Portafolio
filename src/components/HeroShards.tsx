/** Fondo de la portada: líneas finas y un destello cada tanto. */
export default function HeroShards() {
  return (
    <div aria-hidden className="absolute inset-0">
      <span className="destello" />
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="lineas-finas absolute inset-0 h-full w-full"
      >
        <g stroke="var(--hueso)" strokeWidth="1.5" vectorEffect="non-scaling-stroke">
          <path d="M0 330L1440 800" opacity=".7" />
          <path d="M130 900L1440 250" opacity=".9" />
          <path d="M0 200L1010 0" opacity=".45" />
        </g>
      </svg>
    </div>
  );
}
