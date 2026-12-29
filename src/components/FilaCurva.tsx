"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { girar } from "@/lib/girar";

const ANGULO_MAX = 1.3;
/** Con menos tarjetas no alcanza para cerrar la vuelta sin que se vea el salto. */
const MIN_SIN_FIN = 6;

/**
 * Fila de tarjetas sobre una curva: se mueve como el carrusel de fotos. Tocar
 * una de los lados la trae al centro; la del centro responde como siempre.
 * Sin JavaScript queda como una fila que se desliza.
 */
export default function FilaCurva({ children }: { children: ReactNode }) {
  const zonaRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const zona = zonaRef.current;
    if (!zona) return;
    const tarjetas = [...zona.children] as HTMLElement[];
    const total = tarjetas.length;
    if (!total) return;
    const sinFin = total >= MIN_SIN_FIN;
    zona.dataset.curva = "";
    zona.scrollLeft = 0;

    let paso = 0;
    let radio = 0;
    const medir = () => {
      paso = tarjetas[0].offsetWidth + 16;
      radio = Math.max(zona.clientWidth * 0.72, paso * 2.2);
      // La tarjeta que da la vuelta debe hacerlo ya invisible.
      if (sinFin) radio = Math.min(radio, (total * paso) / 2 / ANGULO_MAX);
      zona.style.perspective = `${radio * 2}px`;
    };
    const dibujar = (posicion: number) => {
      tarjetas.forEach((tarjeta, i) => {
        let d = i - posicion;
        if (sinFin) d -= total * Math.round(d / total);
        const a = (d * paso) / radio;
        const visible = Math.min(1, Math.max(0, (ANGULO_MAX - Math.abs(a)) / 0.25));
        const x = radio * Math.sin(a);
        const z = radio * (Math.cos(a) - 1);
        Object.assign(tarjeta.style, {
          // Quieta en el centro va sin transformar, para que el texto quede nítido.
          transform: a && visible ? `translate3d(${x}px, 0, ${z}px) rotateY(${a}rad)` : "none",
          opacity: String(visible),
          zIndex: String(100 - Math.round(Math.abs(d) * 10)),
          pointerEvents: visible ? "" : "none",
        });
      });
    };

    const giro = girar(zona, {
      total,
      sinFin,
      paso: () => paso,
      dibujar,
      alCentrar: (centro) => {
        tarjetas.forEach((tarjeta, i) => tarjeta.toggleAttribute("data-centro", i === centro));
        // Con las flechas, el foco acompaña a la tarjeta del centro.
        const activa = document.activeElement;
        if (activa !== tarjetas[centro] && zona.contains(activa) && activa?.matches(":focus-visible"))
          tarjetas[centro].focus({ preventScroll: true });
      },
      alTocar: (e, centro) => {
        const i = tarjetas.findIndex((tarjeta) => tarjeta.contains(e.target as Node));
        if (i < 0 || i === centro) return;
        e.preventDefault();
        e.stopPropagation();
        giro.ir(i);
      },
    });
    // Al tabular, la tarjeta enfocada viene al centro.
    const enfocar = (e: FocusEvent) => {
      const i = tarjetas.indexOf(e.target as HTMLElement);
      if (i >= 0 && !tarjetas[i].hasAttribute("data-centro") && tarjetas[i].matches(":focus-visible"))
        giro.ir(i);
    };
    zona.addEventListener("focusin", enfocar);
    tarjetas[0].toggleAttribute("data-centro", true);

    const medidor = new ResizeObserver(() => {
      medir();
      giro.redibujar();
    });
    medir();
    giro.redibujar();
    medidor.observe(zona);

    return () => {
      giro.parar();
      medidor.disconnect();
      zona.removeEventListener("focusin", enfocar);
      delete zona.dataset.curva;
      tarjetas.forEach((tarjeta) => {
        tarjeta.removeAttribute("style");
        tarjeta.removeAttribute("data-centro");
      });
    };
  }, []);

  return (
    <div
      ref={zonaRef}
      className="fila-tarjetas grid snap-x scroll-px-4 auto-cols-[17rem] md:auto-cols-[20rem] lg:auto-cols-[clamp(22rem,min(29vw,58svh),34rem)] grid-flow-col gap-4 overflow-x-auto px-4 pb-4 md:scroll-px-8 md:px-8"
    >
      {children}
    </div>
  );
}
