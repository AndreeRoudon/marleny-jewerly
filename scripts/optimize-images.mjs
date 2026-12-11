// Convierte las fotos de producto generadas con Higgsfield (images/*/resultats/*.png)
// a webp optimizado en public/images/products, con su nombre de producto.
// Uso: node scripts/optimize-images.mjs
import { mkdir, readdir, rm } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const OUT = "public/images/products";

/** Archivo generado (id Higgsfield) -> slug del producto. */
const products = {
  images_pulgares: {
    "798636e8": "pulsera-corazones-entrelazados", // 00
    "1699b45b": "pulsera-cuadrifolio", // 01
    "f555e75b": "pulsera-trebol-filigrana", // 02
    "e3504888": "pulsera-dijes-celestiales", // 03
    "ed6a545b": "pulsera-piedras-de-colores", // 04
    "023c38f5": "pulsera-perlas-y-esferas", // 05
    "0d6be560": "pulsera-cristales-facetados", // 06
    "c8a3482f": "pulsera-nudo-celta", // 07
    "b4aaed01": "pulsera-perlas-naturales", // 08
    "dd65b9f6": "pulsera-cuentas-rojas", // 09
    "f80c5c9c": "pulsera-rombos-y-esferas", // 10
    "92931ac4": "pulsera-diamantada", // 11
    "c1e9286b": "pulsera-corazones-torzal", // 12
    "c7fa8132": "pulsera-espiga-de-bolitas", // 14
    "0e9554ef": "pulsera-dijes-de-la-suerte", // 15
    "c9b0b3d2": "pulsera-espiral", // 16
    "da502fe4": "pulsera-bolitas-clasicas", // 17
    "5b4ae4f4": "pulsera-san-benito", // 18
    "ce5f074c": "pulsera-arbol-de-la-vida", // 19
    "f496ed53": "pulsera-flor-de-colores", // 21
    "d15da144": "pulsera-doble-bolita", // 22
    "5bdb8b4f": "pulsera-espiral-fina", // 23
  },
  "images_collares-y-aretes": {
    "a29ac71e": "juego-arbol-de-la-vida", // c01
    "21a708e2": "juego-flor-delicada", // c02
    "f1ff9724": "juego-corazon", // c03
    "3a352a09": "juego-corazon-rubi", // c04
    "3c525df4": "juego-luna-calada", // c05
    "3a679269": "juego-osito-onix", // c06
    "1457fa6f": "juego-flor-de-loto", // c08
    "5a2208a7": "juego-flor-filigrana", // c09
    "1a14a418": "collar-flor-turquesa", // c10
    "40a2fdf4": "juego-mariposa-filigrana", // c11
    "fa524709": "juego-estrella-filigrana", // c12
    "57a5e819": "juego-flor-de-cerezo", // c13
    "7ddc1ab4": "collar-cruz-clasica", // c15
    "4938e61b": "collar-ancla", // c16
    "fde44fff": "collar-medalla", // c17
    "c272bb27": "collar-timon-marinero", // c18
    "3736d11c": "juego-colibri", // c20
  },
};

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

for (const [group, map] of Object.entries(products)) {
  const dir = path.join("images", group, "resultats");
  const files = (await readdir(dir)).filter((f) => f.endsWith(".png"));
  for (const [id, slug] of Object.entries(map)) {
    const file = files.find((f) => f.includes(`_${id}-`));
    if (!file) throw new Error(`No se encontró la imagen ${id} (${slug}) en ${dir}`);
    await sharp(path.join(dir, file))
      .resize(1200, 1500, { fit: "cover", position: "centre" })
      .webp({ quality: 80 })
      .toFile(path.join(OUT, `${slug}.webp`));
    console.log(`✓ products/${slug}.webp`);
  }
}

// Fotos de joyas puestas (Higgsfield) para los bloques editoriales de la home.
const LIFESTYLE = "public/images/lifestyle";
// Debe coincidir con lifestyleSlugs de src/lib/products.ts
const lifestyleSlugs = [
  "juego-corazon-rubi",
  "collar-flor-turquesa",
  "pulsera-dijes-de-la-suerte",
  "juego-mariposa-filigrana",
  "pulsera-perlas-naturales",
];
await mkdir(LIFESTYLE, { recursive: true });
for (const slug of lifestyleSlugs) {
  await sharp(path.join("images", "portes", `porte-${slug}.png`))
    .resize(1200, 1500, { fit: "cover", position: "centre" })
    .webp({ quality: 80 })
    .toFile(path.join(LIFESTYLE, `${slug}-modelo.webp`));
  console.log(`✓ lifestyle/${slug}-modelo.webp`);
}

// Foto de ambiente "Brilla siempre" (pulseras colgadas, Higgsfield) para la página de inicio.
await sharp("images/ambiance/brilla-siempre.png")
  .resize({ width: 2400 })
  .webp({ quality: 80 })
  .toFile("public/images/brilla-siempre.webp");
console.log("✓ brilla-siempre.webp");
