"use client";

import { useEffect } from "react";

/**
 * En el inicio: el video de la portada se detiene al salir de pantalla y la
 * tarjeta que cruza el centro se marca con data-centro (se enciende en celular).
 */
export default function EnPantalla() {
  useEffect(() => {
    const videos = new IntersectionObserver((entradas) => {
      for (const { isIntersecting, target } of entradas) {
        const video = target as HTMLVideoElement;
        if (isIntersecting) video.play().catch(() => {});
        else video.pause();
      }
    });
    document.querySelectorAll(".portada video").forEach((v) => videos.observe(v));

    const tarjetas = new IntersectionObserver(
      (entradas) => {
        for (const { isIntersecting, target } of entradas)
          target.toggleAttribute("data-centro", isIntersecting);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    document.querySelectorAll(".tarjeta").forEach((t) => tarjetas.observe(t));

    return () => {
      videos.disconnect();
      tarjetas.disconnect();
    };
  }, []);

  return null;
}
