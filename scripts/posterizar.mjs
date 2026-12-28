// Convierte fotos en láminas de 3 tintas para los títulos.
// Uso: node scripts/posterizar.mjs   (edita `laminas` para cambiar las fotos)
import sharp from "sharp";

const W = 1500;
const H = 600;
const dir = "public/images/";

const laminas = {
  portada: {
    tintas: ["#ff0a78", "#fbff12", "#ff9cc8"],
    fotos: [
      "urbano/IMG_8244.JPG",
      "festivales/IMG_8591.JPG",
      "festivales/IMG_8699.JPG",
      "festivales/IMG_8546.JPG",
      "festivales/IMG_8767.JPG",
      "festivales/160244.jpg",
    ],
  },
  diseno: { tintas: ["#8a8200", "#fbff12", "#feffc4"], fotos: ["festivales/IMG_8615.JPG"] },
  fotografia: { tintas: ["#7a0044", "#ff0a78", "#ff9cc8"], fotos: ["festivales/IMG_8591.JPG"] },
  ilustracion: { tintas: ["#0b6a88", "#5ef2ff", "#dcfdff"], fotos: ["festivales/IMG_8699.JPG"] },
};

async function posterizar(foto, tintas) {
  const gris = await sharp(dir + foto)
    .rotate()
    .resize(W, H, { fit: "cover", position: "attention" })
    .greyscale()
    .blur(2.5)
    .raw()
    .toBuffer();
  // Cortes por percentil: así las fotos muy oscuras también se leen.
  const orden = Uint8Array.from(gris).sort();
  const cortes = [orden[Math.floor(orden.length * 0.45)], orden[Math.floor(orden.length * 0.8)]];
  const rgb = tintas.map((t) => [1, 3, 5].map((i) => parseInt(t.slice(i, i + 2), 16)));
  const salida = Buffer.alloc(W * H * 3);
  for (let i = 0; i < W * H; i++) {
    const v = gris[i];
    salida.set(rgb[v <= cortes[0] ? 0 : v <= cortes[1] ? 1 : 2], i * 3);
  }
  return salida;
}

for (const [nombre, { tintas, fotos }] of Object.entries(laminas)) {
  const cuadros = await Promise.all(fotos.map((f) => posterizar(f, tintas)));
  const info = await sharp(Buffer.concat(cuadros), {
    raw: { width: W, height: H * fotos.length, channels: 3 },
  })
    .webp({ quality: 70 })
    .toFile(`${dir}poster/${nombre}.webp`);
  console.log(nombre, Math.round(info.size / 1024) + " KB");
}
