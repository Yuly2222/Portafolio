import { Mail, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import InstagramIcon from "@/components/icons/InstagramIcon";

const linkClass =
  "flex min-h-11 items-center gap-3 break-all font-semibold hover:text-amarillo";

export default function Footer() {
  const { instagramUrl, email, whatsappNumber } = siteConfig;

  return (
    <footer id="contacto" className="scroll-mt-14 px-4 pb-8 pt-16 md:px-8 md:pt-28">
      <h2 className="ancha text-[11.5vw] text-amarillo">Hablemos</h2>

      <div className="mt-8 grid gap-8 md:mt-12 md:grid-cols-2">
        <p className="max-w-[34ch] text-xl font-medium leading-snug md:text-2xl">
          {siteConfig.availability}
        </p>
        <div className="flex flex-col gap-1 md:text-lg">
          <a href={`mailto:${email}`} className={linkClass}>
            <Mail size={20} aria-hidden className="shrink-0" />
            {email}
          </a>
          <a href={instagramUrl} target="_blank" rel="noreferrer" className={linkClass}>
            <InstagramIcon size={20} />
            {instagramUrl.replace(/^https?:\/\/(www\.)?/, "")}
          </a>
          {whatsappNumber && (
            <a
              href={`https://wa.me/${whatsappNumber.replace(/\D/g, "")}`}
              target="_blank"
              rel="noreferrer"
              className={linkClass}
            >
              <Phone size={20} aria-hidden className="shrink-0" />
              {whatsappNumber}
            </a>
          )}
        </div>
      </div>

      <p className="mt-20 text-sm text-hueso/75">
        © {new Date().getFullYear()} {siteConfig.name}
      </p>
    </footer>
  );
}
