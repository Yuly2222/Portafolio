import type { Disciplina } from "@/data/site";

/**
 * Dibujos isométricos hechos con cajas y cilindros. En reposo solo se ve la
 * línea; al activar la tarjeta cada cara toma su tono (clases en globals.css).
 */
type P3 = [number, number, number];
type P2 = [number, number];
/** a: clara, b: media, c: oscura, g: acento, n: solo línea */
type Tono = "a" | "b" | "c" | "g" | "n";
type Cara = { pts: P2[]; tono: Tono; abierta?: boolean };

const iso = ([x, y, z]: P3): P2 => [(x - y) * 0.866, (x + y) * 0.5 - z];
const cara = (tono: Tono, ...pts: P3[]): Cara => ({ tono, pts: pts.map(iso) });
const linea = (...pts: P3[]): Cara => ({ ...cara("n", ...pts), abierta: true });

/** Las tres caras visibles de una caja. */
const caja = (
  [x0, x1]: P2,
  [y0, y1]: P2,
  [z0, z1]: P2,
  [arriba, frente, lado]: [Tono, Tono, Tono] = ["a", "b", "c"],
): Cara[] => [
  cara(lado, [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]),
  cara(frente, [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]),
  cara(arriba, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]),
];

/** Rectángulo sobre la cara frontal (y fijo). */
const placa = (tono: Tono, [x0, x1]: P2, y: number, [z0, z1]: P2) =>
  cara(tono, [x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]);

const angulos = Array.from({ length: 48 }, (_, i) => (i / 48) * Math.PI * 2);
const circulo = (eje: "y" | "z", c: P3, r: number): P3[] =>
  angulos.map((a) =>
    eje === "y"
      ? [c[0] + r * Math.cos(a), c[1], c[2] + r * Math.sin(a)]
      : [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a), c[2]],
  );

/** Contorno convexo (cadena monótona): silueta de un cilindro. */
function contorno(pts: P2[]): P2[] {
  const orden = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const mitad = (lista: P2[]) => {
    const pila: P2[] = [];
    for (const p of lista) {
      while (pila.length > 1) {
        const [a, b] = pila.slice(-2);
        if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0) break;
        pila.pop();
      }
      pila.push(p);
    }
    return pila.slice(0, -1);
  };
  return [...mitad(orden), ...mitad(orden.reverse())];
}

const cilindro = (
  eje: "y" | "z",
  c: P3,
  r: number,
  largo: number,
  [cuerpo, tapa]: [Tono, Tono],
): Cara[] => {
  const fin: P3 = eje === "y" ? [c[0], c[1] + largo, c[2]] : [c[0], c[1], c[2] + largo];
  const extremo = circulo(eje, fin, r).map(iso);
  return [
    { tono: cuerpo, pts: contorno([...circulo(eje, c, r).map(iso), ...extremo]) },
    { tono: tapa, pts: extremo },
  ];
};
const disco = (tono: Tono, eje: "y" | "z", c: P3, r: number) => cara(tono, ...circulo(eje, c, r));

/** Flecha de cursor con espesor. */
const FLECHA: P2[] = [[0, 0], [0, -62], [14, -49], [24, -70], [36, -64], [26, -44], [44, -43]];
const flecha = (y: number, x: number, z: number, tono: Tono) =>
  cara(tono, ...FLECHA.map(([dx, dz]): P3 => [x + dx, y, z + dz]));

const DIBUJOS: Record<Disciplina["slug"], Cara[]> = {
  diseno: [
    ...caja([5, 155], [0, 78], [0, 10]),
    ...caja([55, 105], [18, 58], [10, 26]),
    ...caja([12, 148], [0, 66], [26, 132]),
    ...[6, 14, 22, 30].map((y) => linea([148, y + 10, 44], [148, y + 10, 114])),
    placa("c", [20, 140], 66, [40, 124]),
    placa("g", [27, 84], 66, [62, 116]),
    placa("b", [27, 84], 66, [106, 116]),
    placa("a", [92, 132], 66, [92, 116]),
    placa("a", [92, 132], 66, [62, 84]),
    linea([27, 66, 54], [132, 66, 54]),
    linea([27, 66, 47], [104, 66, 47]),
    placa("g", [126, 138], 66, [30, 35]),
    ...caja([0, 128], [104, 150], [0, 8]),
    ...[108, 118, 128].flatMap((y) =>
      Array.from({ length: 10 }, (_, i) =>
        cara("b", [5 + i * 12, y, 8], [14 + i * 12, y, 8], [14 + i * 12, y + 7, 8], [5 + i * 12, y + 7, 8]),
      ),
    ),
    cara("g", [30, 138, 8], [98, 138, 8], [98, 145, 8], [30, 145, 8]),
    flecha(104, 118, 100, "c"),
    flecha(114, 118, 100, "a"),
  ],
  fotografia: [
    ...caja([0, 160], [0, 52], [0, 98]),
    placa("c", [0, 160], 52, [12, 78]),
    cara("c", [160, 0, 12], [160, 52, 12], [160, 52, 78], [160, 0, 78]),
    ...caja([52, 112], [4, 52], [98, 124]),
    placa("g", [62, 102], 52, [104, 118]),
    ...cilindro("z", [24, 26, 98], 15, 9, ["b", "a"]),
    disco("n", "z", [24, 26, 107], 9),
    ...cilindro("z", [136, 28, 98], 12, 5, ["b", "a"]),
    ...cilindro("z", [136, 28, 103], 7, 5, ["g", "g"]),
    placa("g", [138, 152], 52, [82, 92]),
    ...cilindro("y", [82, 52, 46], 43, 12, ["b", "a"]),
    ...cilindro("y", [82, 64, 46], 38, 26, ["c", "b"]),
    ...cilindro("y", [82, 90, 46], 41, 16, ["b", "a"]),
    disco("c", "y", [82, 106, 46], 33),
    disco("g", "y", [82, 106, 46], 23),
    disco("c", "y", [82, 106, 46], 12),
    disco("a", "y", [72, 106, 58], 5),
  ],
  ilustracion: [
    ...caja([0, 170], [0, 18], [0, 134]),
    placa("c", [8, 162], 18, [8, 126]),
    disco("g", "y", [122, 18, 88], 27),
    cara("a", [8, 18, 126], [52, 18, 126], [64, 18, 88], [92, 18, 96], [70, 18, 58], [108, 18, 62], [162, 18, 8], [86, 18, 36], [94, 18, 48], [44, 18, 50], [58, 18, 74], [30, 18, 74]),
    cara("b", [8, 18, 60], [28, 18, 40], [22, 18, 38], [48, 18, 8], [8, 18, 8]),
    cara("a", [6, 62, 0], [92, 62, 0], [92, 126, 0], [6, 126, 0]),
    cara("a", [14, 56, 2], [100, 56, 2], [100, 120, 2], [14, 120, 2]),
    cara("g", [24, 112, 2], [48, 70, 2], [58, 92, 2], [70, 78, 2], [90, 112, 2]),
    disco("b", "z", [80, 70, 2], 7),
    ...cilindro("z", [140, 78, 0], 19, 52, ["g", "b"]),
    ...cilindro("z", [140, 78, 52], 13, 7, ["b", "a"]),
    ...cilindro("z", [140, 78, 59], 7, 9, ["a", "a"]),
    ...cilindro("z", [140, 118, 0], 19, 22, ["b", "c"]),
    disco("g", "z", [140, 118, 22], 14),
  ],
};

const ANCHO = 360;
const ALTO = 280;
const n = (valor: number) => valor.toFixed(1);

export default function Dibujo({ slug }: { slug: Disciplina["slug"] }) {
  const caras = DIBUJOS[slug];

  // Encaja el dibujo al centro.
  const xs = caras.flatMap(({ pts }) => pts.map(([x]) => x));
  const ys = caras.flatMap(({ pts }) => pts.map(([, y]) => y));
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const k = Math.min(340 / (x1 - x0), 270 / (y1 - y0));
  const enLienzo = ([x, y]: P2): P2 => [
    ANCHO / 2 + (x - (x0 + x1) / 2) * k,
    ALTO / 2 + (y - (y0 + y1) / 2) * k,
  ];
  const trazo = (pts: P2[]) => "M" + pts.map((p) => enLienzo(p).map(n).join(" ")).join("L");

  return (
    <svg aria-hidden viewBox={`0 0 ${ANCHO} ${ALTO}`} className="dibujo w-full">
      {caras.map(({ pts, tono, abierta }, i) => (
        <path key={i} className={`tono-${tono}`} d={trazo(pts) + (abierta ? "" : "Z")} />
      ))}
    </svg>
  );
}
