import type { Metadata } from "next";
import DrawPad from "@/components/DrawPad";
import Obras from "@/components/Obras";
import PageTitle from "@/components/PageTitle";
import Shards from "@/components/Shards";
import { disciplinas, obras } from "@/data/site";
import { getPhotos } from "@/lib/photos";

const disciplina = disciplinas[2];

export const metadata: Metadata = {
  title: disciplina.label,
  description: disciplina.intro,
};

export default async function Reconocimientos() {
  const imagenes = await getPhotos("ilustracion", disciplina.label);
  const conFoto = [...obras].sort((a, b) => b.year - a.year).map((obra) => {
    const foto = imagenes.find(({ src }) => src.endsWith(`/${obra.imagen}`));
    return { ...obra, foto: foto && { ...foto, alt: obra.alt ?? obra.titulo } };
  });

  return (
    <div data-mundo={disciplina.slug}>
      <PageTitle disciplina={disciplina} />
      <Shards de="var(--cian)" a="var(--tinta)" />
      <section className="reticula pb-16 pt-10 md:pb-24 md:pt-16">
        <h2 className="ancha px-4 pb-6 text-[10vw] text-cian md:px-8 md:pb-10 md:text-7xl">
          {obras[0].year}–{obras[obras.length - 1].year}
        </h2>
        <Obras obras={conFoto} />
      </section>
      <Shards de="var(--tinta)" a="var(--cian)" />
      <div className="bg-cian py-10 text-tinta">
        <DrawPad />
      </div>
      <Shards de="var(--cian)" a="var(--tinta)" />
    </div>
  );
}
