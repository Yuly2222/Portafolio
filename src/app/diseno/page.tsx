import type { Metadata } from "next";
import Dibujo from "@/components/Dibujo";
import Foto from "@/components/Foto";
import PageTitle from "@/components/PageTitle";
import Shards from "@/components/Shards";
import Tarjeta from "@/components/Tarjeta";
import { disciplinas, proyectos } from "@/data/site";
import { getPhotos } from "@/lib/photos";

const disciplina = disciplinas[0];

export const metadata: Metadata = {
  title: disciplina.label,
  description: disciplina.intro,
};

export default async function Diseno() {
  const conPortada = await Promise.all(
    proyectos.map(async (proyecto) => ({
      ...proyecto,
      portada: (await getPhotos(`diseno/${proyecto.slug}`, proyecto.titulo))[0],
    })),
  );

  return (
    <div data-mundo={disciplina.slug}>
      <PageTitle disciplina={disciplina} />
      <Shards de="var(--amarillo)" a="var(--tinta)" />
      <section className="reticula pb-16 pt-10 md:pb-24 md:pt-16">
        <h2 className="ancha px-4 pb-6 text-[10vw] text-amarillo md:px-8 md:pb-10 md:text-7xl">
          Proyectos
        </h2>
        <div className="fila-tarjetas grid snap-x scroll-px-4 auto-cols-[17rem] grid-flow-col gap-4 overflow-x-auto px-4 pb-4 md:scroll-px-8 md:px-8">
          {conPortada.map(({ slug, titulo, rol, year, portada }) => (
            <Tarjeta
              key={slug}
              href={`/diseno/${slug}`}
              mundo={disciplina.slug}
              titulo={titulo}
              descripcion={rol}
              pie={String(year)}
              chica
            >
              {portada ? (
                <span className="tarjeta-foto relative block aspect-[4/3]">
                  <Foto src={portada.src} alt="" fill sizes="17rem" className="object-cover" />
                </span>
              ) : (
                <Dibujo slug={disciplina.slug} />
              )}
            </Tarjeta>
          ))}
        </div>
      </section>
    </div>
  );
}
