/** Recordatorio de contenido faltante. Solo se ve en desarrollo, nunca publicado. */
export default function DevHint({ children }: { children: React.ReactNode }) {
  if (process.env.NODE_ENV === "production") return null;
  return (
    <p className="mx-4 my-6 border-2 border-dashed border-current p-6 font-medium md:mx-8">
      {children}
    </p>
  );
}
