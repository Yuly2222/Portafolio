type Opciones = {
  total: number;
  /** Tras la última pieza vuelve la primera. */
  sinFin: boolean;
  /** Píxeles que avanzan una pieza; sin él, depende del ancho de la zona. */
  paso?: () => number;
  /** Pinta la posición, en piezas; crece sin límite si es sin fin. */
  dibujar: (posicion: number) => void;
  alCentrar?: (indice: number) => void;
  /** Toque sin arrastre. `centro` es la pieza que está en el medio. */
  alTocar: (evento: MouseEvent, centro: number) => void;
};

/**
 * Movimiento común de los carruseles curvos: arrastre, rueda en horizontal y
 * flechas mueven un destino que siempre acaba en una pieza entera.
 */
export function girar(
  zona: HTMLElement,
  { total, sinFin, paso, dibujar, alCentrar, alTocar }: Opciones,
) {
  const modulo = (i: number) => ((i % total) + total) % total;
  const reducido = matchMedia("(prefers-reduced-motion: reduce)");
  const control = new AbortController();
  let posicion = 0;
  let destino = 0;
  let cuadro = 0;
  let anterior = 0;
  let espera = 0;
  let movido = false;
  let arrastre: { id: number; x: number; base: number } | null = null;

  const animar = (ahora: number) => {
    const dt = Math.min(ahora - anterior, 60);
    anterior = ahora;
    posicion += (destino - posicion) * (1 - Math.exp(-dt / 100));
    if (Math.abs(destino - posicion) < 0.00035) posicion = destino;
    dibujar(posicion);
    cuadro = posicion === destino ? 0 : requestAnimationFrame(animar);
  };
  const mover = (nuevo: number) => {
    destino = sinFin ? nuevo : Math.min(total - 1, Math.max(0, nuevo));
    alCentrar?.(modulo(Math.round(destino)));
    if (reducido.matches) {
      cancelAnimationFrame(cuadro);
      cuadro = 0;
      posicion = destino;
      dibujar(posicion);
    } else if (!cuadro && posicion !== destino) {
      anterior = performance.now();
      cuadro = requestAnimationFrame(animar);
    }
  };
  const ajustar = () => mover(Math.round(destino));
  /** Lleva una pieza al centro por el camino más corto. */
  const ir = (indice: number) => {
    clearTimeout(espera);
    const cerca = Math.round(destino);
    let d = indice - modulo(cerca);
    if (sinFin) {
      d = modulo(d);
      if (d > total / 2) d -= total;
    }
    mover(cerca + d);
  };

  // Solo la rueda en horizontal: en vertical se sigue bajando por la página.
  const rueda = (e: WheelEvent) => {
    const dx = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
    if (e.ctrlKey || (!e.shiftKey && Math.abs(dx) <= Math.abs(e.deltaY))) return;
    e.preventDefault();
    const ancho = zona.clientWidth;
    const unidad = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? ancho : 1;
    mover(destino + (dx * unidad) / (paso?.() ?? Math.max(280, ancho * 0.48)));
    clearTimeout(espera);
    espera = window.setTimeout(ajustar, 180);
  };
  const presionar = (e: PointerEvent) => {
    if (!e.isPrimary || e.button !== 0) return;
    clearTimeout(espera);
    movido = false;
    arrastre = { id: e.pointerId, x: e.clientX, base: destino };
  };
  const soltar = (e: PointerEvent) => {
    if (arrastre?.id !== e.pointerId) return;
    arrastre = null;
    ajustar();
  };
  const arrastrar = (e: PointerEvent) => {
    if (arrastre?.id !== e.pointerId) return;
    // Se soltó fuera de la zona antes de empezar a arrastrar.
    if (e.pointerType === "mouse" && !e.buttons) return soltar(e);
    const dx = e.clientX - arrastre.x;
    if (!movido && Math.abs(dx) > 6) {
      movido = true;
      // Al arrastrar y no al presionar: capturar antes anularía los enlaces.
      zona.setPointerCapture(e.pointerId);
    }
    if (movido) mover(arrastre.base - dx / (paso?.() ?? Math.max(180, zona.clientWidth * 0.56)));
  };
  const tocar = (e: MouseEvent) => {
    // detail 0: Enter o lector de pantalla, no un puntero.
    if (movido && e.detail !== 0) {
      e.preventDefault();
      e.stopPropagation();
    } else alTocar(e, modulo(Math.round(destino)));
  };
  const tecla = (e: KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    clearTimeout(espera);
    mover(Math.round(destino) + (e.key === "ArrowRight" ? 1 : -1));
  };

  const { signal } = control;
  zona.addEventListener("wheel", rueda, { passive: false, signal });
  zona.addEventListener("pointerdown", presionar, { signal });
  zona.addEventListener("pointermove", arrastrar, { signal });
  zona.addEventListener("pointerup", soltar, { signal });
  zona.addEventListener("pointercancel", soltar, { signal });
  zona.addEventListener("lostpointercapture", (e) => e.target === zona && soltar(e), { signal });
  zona.addEventListener("dragstart", (e) => e.preventDefault(), { signal });
  zona.addEventListener("click", tocar, { capture: true, signal });
  zona.addEventListener("keydown", tecla, { signal });

  return {
    ir,
    redibujar: () => dibujar(posicion),
    parar: () => {
      control.abort();
      cancelAnimationFrame(cuadro);
      clearTimeout(espera);
    },
  };
}
