"use client";

import { useLayoutEffect, useRef, type ComponentProps } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { romper } from "@/lib/grieta";

let paginaLista: (() => void) | null = null;

/** Va en el layout: avisa a la transición cuando la página nueva ya está puesta. */
export function TransitionReady() {
  const pathname = usePathname();
  useLayoutEffect(() => {
    paginaLista?.();
    paginaLista = null;
  }, [pathname]);
  return null;
}

/**
 * <Link> que cambia de página con la transición de barras de globals.css. Con
 * `rompe` se agrieta donde se oprime y la página nueva aparece por el hueco.
 */
export default function TransitionLink({
  href,
  rompe = false,
  ...props
}: Omit<ComponentProps<typeof Link>, "href" | "onClick"> & { href: string; rompe?: boolean }) {
  const router = useRouter();
  const pathname = usePathname();
  const golpe = useRef<{ tarjeta: HTMLElement; x: number; y: number } | null>(null);
  const rompiendo = useRef(false);

  return (
    <Link
      href={href}
      onClick={({ currentTarget: tarjeta, clientX, clientY, detail }) => {
        // detail 0: Enter o lector de pantalla; sin puntero se rompe por el centro.
        const { left, top, width, height } = tarjeta.getBoundingClientRect();
        golpe.current = detail
          ? { tarjeta, x: clientX, y: clientY }
          : { tarjeta, x: left + width / 2, y: top + height / 2 };
      }}
      onNavigate={async (event) => {
        const samePage = (href.split("#")[0] || "/") === pathname;
        if (
          samePage ||
          !document.startViewTransition ||
          matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        event.preventDefault();
        if (rompiendo.current) return;

        let grieta: Awaited<ReturnType<typeof romper>> | undefined;
        if (rompe && golpe.current) {
          const { tarjeta, x, y } = golpe.current;
          rompiendo.current = true;
          grieta = await romper(tarjeta, x, y);
          // Mientras se rompía se fue a otra página.
          if (!tarjeta.isConnected) return;
          document.documentElement.dataset.grieta = "";
        }
        const transition = document.startViewTransition(
          () =>
            new Promise<void>((resolve) => {
              paginaLista = resolve;
              router.push(href);
            }),
        );
        // Si la página tarda demasiado, el navegador omite la animación y ya.
        transition.ready.then(grieta?.entrar).catch(() => {});
        transition.finished
          .catch(() => {})
          .finally(() => {
            if (!grieta) return;
            grieta.quitar();
            rompiendo.current = false;
            delete document.documentElement.dataset.grieta;
          });
      }}
      {...props}
    />
  );
}
