"use client";

import { useState, type CSSProperties } from "react";
import type { Photo } from "@/lib/photos";
import Foto from "@/components/Foto";
import Lightbox from "@/components/Lightbox";

/** Proporción (ancho/alto) de cada fila en computador: unas tres fotos horizontales. */
const FILA = 4.5;

/**
 * Parte de su fila que ocupa cada foto en computador. Reparte las fotos en filas
 * de ancho parecido para que la última no quede con una sola.
 */
function repartir(photos: Photo[]) {
  const ratios = photos.map(({ width, height }) => width / height);
  const total = ratios.reduce((a, b) => a + b, 0);
  const filas = Math.max(1, Math.round(total / FILA));
  let suma = 0;
  const fila = ratios.map((ratio) => {
    const centro = suma + ratio / 2;
    suma += ratio;
    return Math.floor((centro / total) * filas);
  });
  const anchos = Array<number>(filas).fill(0);
  ratios.forEach((ratio, i) => (anchos[fila[i]] += ratio));
  return ratios.map((ratio, i) => ({ ratio, parte: ratio / anchos[fila[i]] }));
}

/** Filas justificadas: cada foto conserva su encuadre original. */
export default function PhotoGrid({ photos }: { photos: Photo[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const medidas = repartir(photos);

  return (
    <>
      <div className="flex flex-wrap gap-1.5 px-1.5">
        {photos.map((photo, index) => {
          const { ratio, parte } = medidas[index];
          return (
            <button
              key={photo.src}
              type="button"
              onClick={() => setOpenIndex(index)}
              style={{ flexGrow: ratio * 10, "--ratio": ratio, "--parte": parte } as CSSProperties}
              className="relative cursor-zoom-in overflow-hidden -outline-offset-4 basis-[calc(var(--ratio)*9rem)] sm:basis-[calc(var(--ratio)*15rem)] lg:basis-[calc(var(--parte)*97%)]"
            >
              <Foto
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full"
              />
            </button>
          );
        })}
      </div>

      <Lightbox
        photos={photos}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onIndexChange={setOpenIndex}
      />
    </>
  );
}
