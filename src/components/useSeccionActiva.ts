"use client";

import { useEffect, useState } from "react";

/** Id de la sección que cruza una línea al 60% de la pantalla, o null. */
export function useSeccionActiva(ids: string): string | null {
  const [activa, setActiva] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          setActiva((actual) =>
            isIntersecting ? target.id : actual === target.id ? null : actual,
          );
        }
      },
      { rootMargin: "-60% 0px -40% 0px" },
    );
    for (const id of ids.split(" ")) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [ids]);

  return activa;
}
