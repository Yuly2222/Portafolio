/** Corte en esquirlas entre dos secciones de color plano. Colores en CSS. */
export default function Shards({
  de,
  a,
  acento = "var(--magenta)",
}: {
  de: string;
  a: string;
  acento?: string;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 260"
      preserveAspectRatio="none"
      className="-my-px block h-[18vw] max-h-64 min-h-24 w-full"
      style={{ background: `linear-gradient(${de} 5%, ${a} 5%)` }}
    >
      <path
        fill={de}
        d="M0 0H1440V38L1190 122L1268 66L905 214L1010 92L742 158L690 260L640 118L402 176L486 84L118 232L196 96L0 148Z"
      />
      <path fill={acento} d="M1010 92L905 214L1268 66L1120 96L985 158ZM196 96L150 170L300 112Z" />
    </svg>
  );
}
