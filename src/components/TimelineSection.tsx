import { ChevronDown } from "lucide-react";
import { timeline } from "@/data/site";

export default function TimelineSection() {
  const years = [...new Set(timeline.map((entry) => entry.year))].sort((a, b) => b - a);

  return (
    <details id="recorrido" className="recorrido my-10 scroll-mt-14 md:my-16">
      <summary className="borde-panel flex cursor-pointer items-center justify-between gap-4 px-4 pb-10 pt-6 md:px-8 md:pb-12 md:pt-8">
        <h2 className="ancha text-[8.5vw] md:text-7xl">Recorrido</h2>
        <span className="flex shrink-0 items-center gap-2 font-bold md:gap-4 md:text-2xl">
          <span className="max-sm:hidden">
            {years.at(-1)}–{years[0]}
          </span>
          <ChevronDown aria-hidden strokeWidth={3} className="recorrido-flecha size-7 md:size-12" />
        </span>
      </summary>

      <ol className="px-4 pt-6 md:px-8">
        {years.map((year) => (
          <li
            key={year}
            className="grid gap-4 border-b-4 border-amarillo py-6 last:border-0 md:grid-cols-[14rem_1fr] md:py-8"
          >
            <h3 className="estrecha text-8xl text-amarillo md:text-9xl">{year}</h3>
            <ul className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {timeline
                .filter((entry) => entry.year === year)
                .map((entry, index) => (
                  <li key={index} className="max-w-prose">
                    <p className="text-lg font-bold leading-snug">{entry.title}</p>
                    <p className="text-hueso/75">{entry.description}</p>
                  </li>
                ))}
            </ul>
          </li>
        ))}
      </ol>
    </details>
  );
}
