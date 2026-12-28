"use client";

import { useEffect, useRef, useState } from "react";

const TINTAS = ["#5ef2ff", "#fbff12", "#ff0a78"];

/** Lienzo para que quien visita dibuje: el trazo se ensancha con la velocidad. */
export default function DrawPad() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [usado, setUsado] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let trazo = 0;
    let last: { x: number; y: number; w: number } | null = null;

    // ponytail: cambiar el ancho de la ventana borra el dibujo.
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const w = Math.round(canvas.clientWidth * dpr);
      const h = Math.round(canvas.clientHeight * dpr);
      if (canvas.width === w && canvas.height === h) return;
      canvas.width = w;
      canvas.height = h;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    const down = (event: PointerEvent) => {
      canvas.setPointerCapture(event.pointerId);
      last = { x: event.offsetX, y: event.offsetY, w: 2 };
      ctx.fillStyle = ctx.strokeStyle = TINTAS[trazo++ % TINTAS.length];
      setUsado(true);
    };
    const move = (event: PointerEvent) => {
      if (!last) return;
      const x = event.offsetX;
      const y = event.offsetY;
      const dist = Math.hypot(x - last.x, y - last.y);
      if (dist < 4) return;
      const w = last.w * 0.6 + Math.min(46, dist * 1.1) * 0.4;
      // Pluma inclinada: el corte siempre va en diagonal, como una esquirla.
      ctx.beginPath();
      ctx.moveTo(last.x - last.w / 2, last.y + last.w / 2);
      ctx.lineTo(last.x + last.w / 2, last.y - last.w / 2);
      ctx.lineTo(x + w / 2, y - w / 2);
      ctx.lineTo(x - w / 2, y + w / 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke(); // tapa la costura entre tramos
      last = { x, y, w };
    };
    const up = () => {
      last = null;
    };

    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    return () => {
      observer.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
    };
  }, []);

  const borrar = () => {
    const canvas = ref.current;
    canvas?.getContext("2d")?.clearRect(0, 0, canvas.width, canvas.height);
    setUsado(false);
  };

  return (
    <div className="relative mx-4 h-[55svh] bg-tinta text-hueso md:mx-8">
      {!usado && (
        <p className="ancha pointer-events-none select-none absolute inset-0 grid place-items-center text-center text-[8vw] text-cian">
          Dibuja aquí
        </p>
      )}
      <canvas
        ref={ref}
        role="img"
        aria-label="Lienzo para dibujar con el cursor o el dedo"
        className="absolute inset-0 h-full w-full cursor-crosshair touch-none"
      />
      {usado && (
        <button
          type="button"
          onClick={borrar}
          className="absolute bottom-4 right-4 bg-cian px-5 py-3 font-bold text-tinta hover:bg-amarillo"
        >
          Borrar
        </button>
      )}
    </div>
  );
}
