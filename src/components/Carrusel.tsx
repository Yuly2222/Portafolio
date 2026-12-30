"use client";

import { useEffect, useRef, useState } from "react";
import { getImageProps } from "next/image";
import Lightbox from "@/components/Lightbox";
import { girar } from "@/lib/girar";
import type { Photo } from "@/lib/photos";

const RADIO = 2.15;
const CAMARA = 1.85;
const ANGULO_MAX = 1.3;
/** Ancho de una foto más su separación, en anchos de foto. */
const PASO = 1.068;
/** Fotos por segundo que pasan solas. */
const VELOCIDAD = 0.14;

/** Punto de la tira (x, desde el centro) visto en la curva: posición y escala. */
function proyectar(x: number, c: number) {
  const angulo = x / (RADIO * c);
  const escala = (CAMARA * c) / (CAMARA * c + RADIO * c * (1 - Math.cos(angulo)));
  return { angulo, escala, x: RADIO * c * Math.sin(angulo) * escala };
}

/**
 * Carrusel sin fin en el que las fotos se curvan hacia los lados. Gira solo y se
 * detiene al señalarlo, tocarlo o enfocarlo. También se mueve al
 * arrastrar, con la rueda en horizontal o con las flechas; tocar la foto del
 * centro la amplía y tocar una de los lados la trae al centro.
 */
export default function Carrusel({
  photos,
  titulo,
  sentido,
}: {
  photos: Photo[];
  titulo: string;
  sentido: "izquierda" | "derecha";
}) {
  const zonaRef = useRef<HTMLDivElement>(null);
  const lienzoRef = useRef<HTMLCanvasElement>(null);
  const giroRef = useRef<ReturnType<typeof girar>>(null);
  const [centro, setCentro] = useState(0);
  const [abierta, setAbierta] = useState<number | null>(null);

  useEffect(() => {
    const zona = zonaRef.current;
    const lienzo = lienzoRef.current;
    const ctx = lienzo?.getContext("2d");
    if (!zona || !lienzo || !ctx) return;

    const total = photos.length;
    const modulo = (i: number) => ((i % total) + total) % total;
    const imagenes: (ImageBitmap | undefined)[] = [];
    let montado = true;
    let listo = false;
    let ancho = 0;
    let alto = 0;
    let c = 0;
    let vista = 0;

    const dibujar = (posicion: number) => {
      vista = posicion;
      const dpr = Math.min(2, devicePixelRatio);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, ancho, alto);
      if (!listo) return;
      const paso = c * PASO;
      const altura = c * 0.68;
      const cortes = Math.ceil(c / 9);
      const cerca = Math.round(posicion);
      const alcance = Math.ceil((ANGULO_MAX * RADIO) / PASO) + 1;
      // De los lados al centro, para que la foto central quede encima.
      for (let d = alcance; d >= 0; d--) {
        for (const i of d ? [cerca - d, cerca + d] : [cerca]) {
          const img = imagenes[modulo(i)];
          if (!img) continue;
          const { width: w, height: h } = img;
          const sw = Math.min(w, h / 0.68);
          const sh = sw * 0.68;
          const sx = (w - sw) / 2;
          const sy = (h - sh) / 2;
          const inicio = (i - posicion) * paso - c / 2;
          let a = proyectar(inicio, c);
          for (let k = 0; k < cortes; k++) {
            const b = proyectar(inicio + ((k + 1) * c) / cortes, c);
            const enLienzo = b.x > -ancho / 2 && a.x < ancho / 2;
            if (enLienzo && Math.abs(a.angulo) <= ANGULO_MAX && Math.abs(b.angulo) <= ANGULO_MAX && b.x > a.x) {
              const al = (altura * (a.escala + b.escala)) / 2;
              // 0.45 px de más entre cortes: sin rayas.
              const solape = k < cortes - 1 ? 0.45 : 0;
              ctx.drawImage(
                img,
                sx + (k * sw) / cortes,
                sy,
                sw / cortes,
                sh,
                ancho / 2 + a.x,
                (alto - al) / 2,
                b.x - a.x + solape,
                al,
              );
            }
            a = b;
          }
        }
      }
    };

    const giro = girar(zona, {
      total,
      sinFin: true,
      deriva: sentido === "izquierda" ? VELOCIDAD : -VELOCIDAD,
      dibujar,
      alCentrar: setCentro,
      alTocar: (e) => {
        const x = e.clientX - zona.getBoundingClientRect().left - ancho / 2;
        // Puede haberse detenido entre dos fotos: cuenta la que se ve en el medio.
        const i = Math.round(vista);
        const borde = (lado: number) => proyectar((i - vista) * c * PASO + (lado * c) / 2, c).x;
        const salto = x < borde(-1) ? -1 : x > borde(1) ? 1 : 0;
        giro.ir(modulo(i + salto));
        if (!salto) setAbierta(modulo(i));
      },
    });
    giroRef.current = giro;

    const medir = new ResizeObserver(() => {
      ancho = zona.clientWidth;
      alto = zona.clientHeight;
      c = ancho < 650 ? ancho * 0.81 : Math.min(ancho * 0.59, alto * 1.18);
      const dpr = Math.min(2, devicePixelRatio);
      lienzo.width = Math.round(ancho * dpr);
      lienzo.height = Math.round(alto * dpr);
      giro.redibujar();
    });
    medir.observe(zona);

    // Las fotos se piden, ya reducidas, cuando la sección está por aparecer.
    const cargar = async (i: number) => {
      const { props } = getImageProps({
        ...photos[i],
        sizes: "(min-width: 650px) 59vw, 81vw",
      });
      const elegida = new window.Image();
      elegida.sizes = props.sizes ?? "";
      elegida.srcset = props.srcSet ?? "";
      elegida.src = props.src;
      await elegida.decode().catch(() => {});
      // Con srcset, naturalWidth viene dividido por la densidad y el lienzo
      // recortaría una esquina. Sin srcset, la misma foto da su tamaño real.
      const img = new window.Image();
      img.src = elegida.currentSrc || props.src;
      await img.decode().catch(() => {});
      if (!montado || !img.naturalWidth) return;
      // Copia al tamaño en que se ve: reducir la foto en cada cuadro es lo más caro.
      // ponytail: no se rehace al agrandar la ventana; recargar basta.
      const visible = Math.min(img.naturalWidth, img.naturalHeight / 0.68);
      const k = Math.min(1, (c * Math.min(2, devicePixelRatio)) / visible);
      const copia = await createImageBitmap(img, {
        resizeWidth: Math.max(1, Math.round(img.naturalWidth * k)),
        resizeHeight: Math.max(1, Math.round(img.naturalHeight * k)),
        resizeQuality: "high",
      }).catch(() => undefined);
      if (montado) imagenes[i] = copia;
    };
    const cercania = new IntersectionObserver(
      async ([entrada]) => {
        if (!entrada.isIntersecting) return;
        cercania.disconnect();
        const primeras = [...new Set([0, modulo(1), modulo(-1)])];
        await Promise.all(primeras.map(cargar));
        if (!montado) return;
        listo = true;
        giro.redibujar();
        photos.forEach(async (_, i) => {
          if (primeras.includes(i)) return;
          await cargar(i);
          if (montado) giro.redibujar();
        });
      },
      { rootMargin: "600px" },
    );
    cercania.observe(zona);

    return () => {
      montado = false;
      giro.parar();
      medir.disconnect();
      cercania.disconnect();
    };
  }, [photos, sentido]);

  useEffect(() => giroRef.current?.pausar("ampliada", abierta !== null), [abierta]);

  return (
    <>
      <div
        ref={zonaRef}
        role="region"
        aria-roledescription="carrusel"
        aria-label={`${titulo}: flechas para pasar las fotos, Enter para ampliar`}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key !== "Enter" && e.key !== " ") return;
          e.preventDefault();
          setAbierta(centro);
        }}
        className="relative h-[60vw] cursor-grab touch-pan-y select-none overflow-hidden -outline-offset-4 active:cursor-grabbing min-[650px]:h-[min(50vw,75svh)]"
      >
        <canvas ref={lienzoRef} aria-hidden className="absolute inset-0 h-full w-full" />
      </div>
      <p aria-live="polite" className="sr-only">
        {titulo}, foto {centro + 1} de {photos.length}
      </p>
      <Lightbox
        photos={photos}
        index={abierta}
        onClose={() => setAbierta(null)}
        onIndexChange={(i) => {
          setAbierta(i);
          giroRef.current?.ir(i);
        }}
      />
    </>
  );
}
