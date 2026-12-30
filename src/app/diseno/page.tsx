import type { Metadata } from "next";
import Dibujo from "@/components/Dibujo";
import FilaCurva from "@/components/FilaCurva";
import Foto from "@/components/Foto";
import PageTitle from "@/components/PageTitle";
import Shards from "@/components/Shards";
import Tarjeta from "@/components/Tarjeta";
import Vecinos from "@/components/Vecinos";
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
        <FilaCurva>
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
                  <Foto src={portada.src} alt="" fill sizes="(min-width: 1024px) 29vw, 20rem" className="object-cover" />
                </span>
              ) : (
                <Dibujo slug={disciplina.slug} />
              )}
            </Tarjeta>
          ))}
        </FilaCurva>
      </section>
      <Vecinos slug={disciplina.slug} grande />
    </div>
  );
}
