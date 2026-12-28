import type { Metadata } from "next";
import DevHint from "@/components/DevHint";
import DrawPad from "@/components/DrawPad";
import PageTitle from "@/components/PageTitle";
import PhotoGrid from "@/components/PhotoGrid";
import Shards from "@/components/Shards";
import { disciplinas, obras } from "@/data/site";
import { getPhotos } from "@/lib/photos";

const disciplina = disciplinas[2];

export const metadata: Metadata = {
  title: disciplina.label,
  description: disciplina.intro,
};

export default async function Ilustracion() {
  const imagenes = await getPhotos("ilustracion", disciplina.label);

  return (
    <div data-mundo={disciplina.slug}>
      <PageTitle disciplina={disciplina} />
      <div className="flow-root bg-cian pb-10 text-tinta">
        {imagenes.length > 0 ? (
          <PhotoGrid photos={imagenes} />
        ) : (
          <DevHint>Agrega tus ilustraciones en public/images/ilustracion/</DevHint>
        )}

        {obras.map((obra) => (
          <article
            key={obra.titulo}
            className="mx-4 my-12 grid gap-4 border-t-4 border-tinta pt-6 md:mx-8 md:grid-cols-[1fr_auto]"
          >
            <div>
              <h2 className="estrecha text-[13vw] md:text-[8vw]">{obra.titulo}</h2>
              <p className="mt-4 max-w-[40ch] text-xl font-semibold">{obra.detalle}</p>
            </div>
            <p className="font-bold md:text-lg">{obra.year}</p>
          </article>
        ))}

        <DrawPad />
      </div>
      <Shards de="var(--cian)" a="var(--tinta)" />
    </div>
  );
}
