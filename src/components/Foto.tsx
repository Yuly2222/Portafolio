"use client";

import { useLayoutEffect, useRef } from "react";
import Image, { type ImageProps } from "next/image";

const DURACION = 1100;
const CUADRO = 55;
const COLUMNAS = 36;
const FILAS = 44;

/**
 * Un cuadro del efecto: la foto se escribe de arriba abajo con el borde roto en
 * bloques, filas corridas y una banda magenta. `avance` va de 0 a 1; `fondo` es
 * el color que se ve donde aún no hay foto (sin él, solo pasa la interferencia).
 */
function dibujar(
  lienzo: HTMLCanvasElement,
  img: HTMLImageElement,
  { objectFit, objectPosition }: CSSStyleDeclaration,
  avance: number,
  fondo?: string,
) {
  const ctx = lienzo.getContext("2d");
  if (!ctx) return;
  const { width: w, height: h } = lienzo;
  // Mismo encuadre que object-fit (cover o contain) y object-position (en %).
  const [px, py] = objectPosition.split(" ").map((n) => parseFloat(n) / 100);
  const escala = Math[objectFit === "contain" ? "min" : "max"](w / img.naturalWidth, h / img.naturalHeight);
  const ox = (img.naturalWidth - w / escala) * px;
  const oy = (img.naturalHeight - h / escala) * py;
  const trozo = (sx: number, sy: number, an: number, al: number, dx = sx, dy = sy, dal = al) =>
    ctx.drawImage(img, ox + sx / escala, oy + sy / escala, an / escala, al / escala, dx, dy, an, dal);

  ctx.clearRect(0, 0, w, h);
  if (fondo) {
    ctx.fillStyle = fondo;
    ctx.fillRect(0, 0, w, h);
  }

  const borde = avance * h * 1.5;
  // Límites enteros: así las columnas no dejan rayas entre sí.
  const x = (i: number) => Math.round((i * w) / COLUMNAS);
  const fila = h / FILAS;
  const fines: number[] = [];
  let salto = 0;
  for (let i = 0; i < COLUMNAS; i++) {
    // Bloques de ancho irregular: el salto se mantiene varias columnas.
    if (Math.random() < 0.45) salto = Math.random() * h * 0.12;
    const fin = Math.min(h, Math.max(0, borde - salto));
    fines.push(fin);
    if (fin < 1) continue;
    if (fondo) trozo(x(i), 0, x(i + 1) - x(i), fin);
    // Píxeles que se estiran hacia abajo desde el borde.
    if (fin < h && Math.random() < 0.4)
      trozo(x(i), fin - 1, (x(i + 1) - x(i)) * 0.6, 1, x(i), fin, Math.random() * h * 0.16);
  }

  // Filas corridas detrás del borde.
  for (let y = Math.max(0, borde - h * 0.42); y < Math.min(h, borde - h * 0.12); y += fila) {
    if (Math.random() < 0.35) trozo(0, y, w, fila, (Math.random() - 0.5) * w * 0.14, y);
  }

  // Banda magenta: tiñe lo claro y deja las líneas oscuras de la foto.
  ctx.globalCompositeOperation = "multiply";
  ctx.fillStyle = "#ff0a78";
  let arriba = 0;
  for (let i = 0; i < COLUMNAS; i++) {
    if (Math.random() < 0.4) arriba = Math.random() * h * 0.1;
    const y = Math.max(0, borde - h * 0.34 + arriba);
    const fin = Math.min(fines[i], borde - h * 0.12 - arriba / 2);
    if (fin > y) ctx.fillRect(x(i), y, x(i + 1) - x(i), fin - y);
  }
  ctx.globalCompositeOperation = "source-over";
}

/**
 * <Image> que aparece con interferencia al entrar en pantalla y la repite al
 * pasar el cursor por su enlace o botón. El contenedor debe ser `relative`.
 * Sin JavaScript o con movimiento reducido es una imagen normal.
 */
export default function Foto({ alt, ...props }: ImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const lienzoRef = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const img = imgRef.current;
    const lienzo = lienzoRef.current;
    if (!img || !lienzo || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Copia sin srcset: con srcset, naturalWidth no son los píxeles reales.
    const fuente = new window.Image();
    let cuadro = 0;
    const animar = (fondo?: string) => {
      cancelAnimationFrame(cuadro);
      lienzo.width = Math.min(900, img.clientWidth);
      lienzo.height = Math.round((lienzo.width * img.clientHeight) / img.clientWidth);
      const estilo = getComputedStyle(img);
      const inicio = performance.now();
      let ultimo = -CUADRO;
      const paso = (ahora: number) => {
        const t = Math.max(0, ahora - inicio);
        if (t >= DURACION) {
          img.style.opacity = "";
          lienzo.width = 0;
          cuadro = 0;
          return;
        }
        if (t - ultimo >= CUADRO) {
          ultimo = t;
          dibujar(lienzo, fuente, estilo, t / DURACION, fondo);
        }
        cuadro = requestAnimationFrame(paso);
      };
      cuadro = requestAnimationFrame(paso);
    };

    img.style.opacity = "0";
    let montada = true;
    const observador = new IntersectionObserver(
      async ([entrada]) => {
        if (!entrada.isIntersecting) return;
        observador.disconnect();
        await img.decode().catch(() => {});
        fuente.src = img.currentSrc;
        await fuente.decode().catch(() => {});
        if (!montada) return;
        if (fuente.naturalWidth && img.clientWidth) animar("#fbff12");
        else img.style.opacity = "";
      },
      { threshold: 0.2 },
    );
    observador.observe(img);

    const zona = img.closest("a, button") ?? img;
    const repetir = (evento: Event) => {
      const activa =
        evento.type === "focus"
          ? zona.matches(":focus-visible")
          : (evento as PointerEvent).pointerType === "mouse";
      if (activa && !cuadro && !img.style.opacity && fuente.naturalWidth) animar();
    };
    zona.addEventListener("pointerenter", repetir);
    zona.addEventListener("focus", repetir);

    return () => {
      montada = false;
      observador.disconnect();
      cancelAnimationFrame(cuadro);
      img.style.opacity = "";
      zona.removeEventListener("pointerenter", repetir);
      zona.removeEventListener("focus", repetir);
    };
  }, []);

  return (
    <>
      <Image ref={imgRef} alt={alt} {...props} />
      <canvas
        ref={lienzoRef}
        aria-hidden
        width={0}
        height={0}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
    </>
  );
}
