type Punto = [number, number];

const RAYOS = 11;
/** Radio medio, en px, del hueco central: por ahí entra la cámara. */
const HUECO = 34;
const ANILLOS = [HUECO, 85, 155, 250];
const ROTURA = 420;
const ZOOM = 800;

const azar = (min: number, max: number) => min + Math.random() * (max - min);
const trazo = (puntos: Punto[]) => "M" + puntos.map((p) => p.map((n) => n.toFixed(1)).join(" ")).join("L");

/**
 * Rompe la tarjeta como un vidrio en (x, y) de la pantalla. Se resuelve cuando
 * termina de agrietarse; `entrar` hace el zoom por el hueco una vez que la
 * transición de página está lista.
 */
export async function romper(tarjeta: HTMLElement, x: number, y: number) {
  const caja = tarjeta.getBoundingClientRect();
  const [cx, cy] = [x - caja.left, y - caja.top];
  const fin = Math.hypot(caja.width, caja.height);

  // Puntos de cada rayo, relativos al golpe: uno por anillo y uno fuera de la tarjeta.
  const rayos = Array.from({ length: RAYOS }, (_, i) => {
    const angulo = ((i + azar(-0.3, 0.3)) / RAYOS) * Math.PI * 2;
    return [...ANILLOS, fin].map((radio): Punto => {
      const a = angulo + azar(-0.09, 0.09);
      const r = radio * azar(0.75, 1.25);
      return [r * Math.cos(a), r * Math.sin(a)];
    });
  });
  const hueco = rayos.map(([primero]) => primero);

  let grietas = "";
  let esquirlas = "";
  rayos.forEach((rayo, i) => {
    const vecino = rayos[(i + 1) % RAYOS];
    grietas += `<path pathLength="1" d="${trazo(rayo)}"/>`;
    ANILLOS.forEach((_, k) => {
      if (k && Math.random() < 0.7) grietas += `<path pathLength="1" d="${trazo([rayo[k], vecino[k]])}"/>`;
      esquirlas += `<path d="${trazo([rayo[k], rayo[k + 1], vecino[k + 1], vecino[k]])}Z" fill-opacity="${azar(0, 0.3).toFixed(2)}"/>`;
    });
  });

  const vidrio = document.createElement("span");
  vidrio.className = "grieta";
  vidrio.ariaHidden = "true";
  vidrio.innerHTML = `<svg><g transform="translate(${cx} ${cy})">
    <g class="grieta-esquirlas">${esquirlas}</g>
    <g class="grieta-sombra">${grietas}</g><g class="grieta-filo">${grietas}</g>
    <path class="grieta-hueco" d="${trazo(hueco)}Z"/></g></svg>
    <span class="grieta-centro" style="left:${cx}px;top:${cy}px"></span>`;
  tarjeta.append(vidrio);
  tarjeta.animate(
    { transform: ["none", "scale(0.97) rotate(-0.6deg)", "scale(1.01) rotate(0.4deg)", "none"] },
    { duration: 260, easing: "ease-out" },
  );
  await new Promise((listo) => setTimeout(listo, ROTURA));

  return {
    quitar: () => vidrio.remove(),
    entrar: () => {
      const raiz = document.documentElement;
      // Dónde quedó el golpe en la captura: en celular la captura incluye la
      // barra del navegador y no coincide con las coordenadas de la pantalla.
      const { transform } = getComputedStyle(raiz, "::view-transition-group(grieta)");
      const { e: ox, f: oy } = transform.startsWith("matrix") ? new DOMMatrix(transform) : { e: x, f: y };
      const [ancho, alto] = [innerWidth, innerHeight + 200];

      const lejos = Math.hypot(Math.max(ox, ancho - ox), Math.max(oy, alto - oy));
      const cerca = Math.min(...hueco.map((p) => Math.hypot(...p))) * 0.8;
      const escala = lejos / cerca;
      const clipPath = `polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${[...hueco, hueco[0]]
        .map(([px, py]) => `${ox + px}px ${oy + py}px`)
        .join(", ")}, 0 0)`;
      const transformOrigin = `${ox}px ${oy}px`;
      const opciones = { duration: ZOOM, fill: "both" } as const;

      // Escala exponencial: así el acercamiento se siente continuo.
      raiz.animate(
        Array.from({ length: 21 }, (_, i) => ({
          clipPath,
          transformOrigin,
          transform: `scale(${escala ** ((i / 20) ** 1.4)})`,
        })),
        { ...opciones, pseudoElement: "::view-transition-old(root)" },
      );
      raiz.animate(
        { transformOrigin: [transformOrigin, transformOrigin], transform: ["scale(0.8)", "none"] },
        { ...opciones, easing: "ease-out", pseudoElement: "::view-transition-new(root)" },
      );
    },
  };
}
