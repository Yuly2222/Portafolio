"use client";

import { useLayoutEffect, type ComponentProps } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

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

/** <Link> que cambia de página con la transición de barras de globals.css. */
export default function TransitionLink({
  href,
  ...props
}: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <Link
      href={href}
      onNavigate={(event) => {
        const samePage = (href.split("#")[0] || "/") === pathname;
        if (
          samePage ||
          !document.startViewTransition ||
          matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        event.preventDefault();
        const transition = document.startViewTransition(
          () =>
            new Promise<void>((resolve) => {
              paginaLista = resolve;
              router.push(href);
            }),
        );
        // Si la página tarda demasiado, el navegador omite la animación y ya.
        transition.ready.catch(() => {});
        transition.finished.catch(() => {});
      }}
      {...props}
    />
  );
}
