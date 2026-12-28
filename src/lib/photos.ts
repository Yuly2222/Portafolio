import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

/** Lee las imágenes de public/images/<dir>/, ordenadas por nombre de archivo. */
export async function getPhotos(dir: string, label: string): Promise<Photo[]> {
  const fullPath = path.join(process.cwd(), "public", "images", dir);
  if (!fs.existsSync(fullPath)) return [];

  const files = fs
    .readdirSync(fullPath)
    .filter((file) => IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, "es"));

  return Promise.all(
    files.map(async (file, index) => {
      const { width, height, orientation = 1 } = await sharp(
        path.join(fullPath, file),
      ).metadata();
      // Orientación EXIF 5–8: la foto está girada 90°.
      const girada = orientation >= 5;
      return {
        src: `/images/${dir}/${file}`,
        alt: filenameToAlt(file) || `${label}, imagen ${index + 1}`,
        width: girada ? height : width,
        height: girada ? width : height,
      };
    }),
  );
}

/** Vacío si el nombre lo puso la cámara o WhatsApp y no describe nada. */
function filenameToAlt(file: string): string {
  const { name } = path.parse(file);
  if (/^(img[\s_-]?\d|whatsapp|\d+$)/i.test(name)) return "";
  return name
    .replace(/^\d+[\s_-]*/, "")
    .replace(/[-_]+/g, " ")
    .trim();
}
