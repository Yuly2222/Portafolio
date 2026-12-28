"use client";

import { useState } from "react";
import Image from "next/image";
import type { Photo } from "@/lib/photos";
import Lightbox from "@/components/Lightbox";

/** Filas justificadas: cada foto conserva su encuadre original. */
export default function PhotoGrid({ photos }: { photos: Photo[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <div className="flex flex-wrap gap-1.5 px-1.5">
        {photos.map((photo, index) => {
          const ratio = photo.width / photo.height;
          return (
            <button
              key={photo.src}
              type="button"
              onClick={() => setOpenIndex(index)}
              style={{ flexGrow: ratio, flexBasis: `calc(${ratio} * var(--alto))` }}
              className="franja aparece relative cursor-zoom-in overflow-hidden -outline-offset-4 [--alto:9rem] sm:[--alto:15rem] lg:[--alto:19rem]"
            >
              <Image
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
        {/* Evita que la última fila se estire. */}
        <span aria-hidden className="grow-[999]" />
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
