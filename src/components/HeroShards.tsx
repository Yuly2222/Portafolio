import type { CSSProperties } from "react";

/** Líneas rectas que se quiebran de golpe; a los lados, para no tapar la cara. */
const LINEAS: {
  d: string;
  /** Tramos que se ensanchan, en punta por los dos lados. */
  gruesos: string;
  ramas: string;
  grosor: string;
  style: CSSProperties;
}[] = [
  {
    d: "M1150 0L1075 215L1235 165L1005 330L1290 262L1030 425L1130 400L960 900",
    gruesos: "M1235 165L1130 212L1005 330L1156 250ZM1290 262L1177 313L1030 425L1195 342ZM1130 400L1050 596L960 900L1074 604Z",
    ramas: "M1235 165L1330 118L1292 150L1405 88M1005 330L935 425L968 412L905 505M1062 600L1140 690L1100 692L1165 790",
    grosor: "max-md:stroke-[5] stroke-[9]",
    style: { animationDuration: "11s" },
  },
  {
    d: "M490 0L405 300L520 262L300 445L500 392L335 545L400 530L200 900",
    gruesos: "M520 262L419 320L300 445L445 351ZM500 392L426 444L335 545L442 462ZM400 530L309 672L200 900L331 684Z",
    ramas: "M300 445L212 482L256 484L150 562M320 678L395 742L360 745L425 835",
    grosor: "max-md:stroke-[4] stroke-[7]",
    style: { animationDuration: "7s", animationDelay: "0.12s" },
  },
  {
    d: "M1400 0L1345 470L1435 432L1235 600L1425 548L1290 680L1240 900",
    gruesos: "M1400 0L1370 187L1345 470L1386 189ZM1435 432L1344 486L1235 600L1366 512Z",
    ramas: "M1235 600L1175 662L1207 660L1135 752",
    grosor: "max-md:stroke-[3] stroke-[5]",
    style: { animationDuration: "8.3s", animationDelay: "0.25s" },
  },
  {
    d: "M290 0L150 560L265 520L55 690L215 645L90 760L40 900",
    gruesos: "M265 520L170 575L55 690L192 601ZM215 645L158 684L90 760L172 698Z",
    ramas: "M150 560L92 598L118 602L48 640",
    grosor: "max-md:stroke-[3] stroke-[5]",
    style: { animationDuration: "13s", animationDelay: "0.4s" },
  },
];

/** Fondo de la portada: esquirlas rojas, líneas finas y zigzags que caen cada tanto. */
export default function HeroShards() {
  return (
    <div aria-hidden className="absolute inset-0">
      <span className="destello" />
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="esquirlas absolute inset-0 h-full w-full"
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
      {LINEAS.map(({ d, gruesos, ramas, grosor, style }) => (
        <svg key={d} viewBox="0 0 1440 900" preserveAspectRatio="none" className="rayo" style={style}>
          <path d={d} className={grosor} vectorEffect="non-scaling-stroke" />
          <path d={gruesos} fill="var(--rojo)" stroke="none" />
          <path d={ramas} className="max-md:stroke-[2] stroke-[3.5]" vectorEffect="non-scaling-stroke" />
        </svg>
      ))}
    </div>
  );
}
