"use client";

import { useState } from "react";
import Dibujo from "@/components/Dibujo";
import Foto from "@/components/Foto";
import Lightbox from "@/components/Lightbox";
import Tarjeta from "@/components/Tarjeta";
import type { Obra } from "@/data/site";
import type { Photo } from "@/lib/photos";

/** Fila de tarjetas de reconocimientos. Las que tienen foto la abren en grande. */
export default function Obras({ obras }: { obras: (Obra & { foto?: Photo })[] }) {
  const [abierta, setAbierta] = useState<number | null>(null);
  const fotos = obras.flatMap(({ foto }) => foto ?? []);

  return (
    <>
      <div className="fila-tarjetas grid snap-x scroll-px-4 auto-cols-[17rem] grid-flow-col gap-4 overflow-x-auto px-4 pb-4 md:scroll-px-8 md:px-8">
        {obras.map(({ titulo, year, detalle, foto, foco, entera }) => (
          <Tarjeta
            key={titulo}
            onClick={foto && (() => setAbierta(fotos.indexOf(foto)))}
            mundo="ilustracion"
            titulo={titulo}
            descripcion={detalle}
            pie={String(year)}
            chica
          >
            {foto ? (
              <span className="tarjeta-foto relative block aspect-[4/3]">
                <Foto
                  src={foto.src}
                  alt={foto.alt}
                  fill
                  sizes="(min-width: 768px) 20rem, 60vw"
                  className={entera ? "object-contain" : "object-cover"}
                  style={{ objectPosition: foco }}
                />
              </span>
            ) : (
              <Dibujo slug="ilustracion" />
            )}
          </Tarjeta>
        ))}
      </div>
      <Lightbox
        photos={fotos}
        index={abierta}
        onClose={() => setAbierta(null)}
        onIndexChange={setAbierta}
      />
    </>
  );
}
