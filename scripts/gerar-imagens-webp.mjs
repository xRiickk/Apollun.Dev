// Gera as variantes WebP das imagens do portfólio e do ícone a partir dos
// PNGs versionados em public/. Roda antes do build (ver "build" no
// package.json) para os .webp não precisarem ficar no repositório.
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const showcase = ["niero", "paola"];
const variants = ["desktop", "tablet", "mobile"];

await mkdir(path.join(root, "public/showcase"), { recursive: true });

for (const name of showcase) {
  for (const variant of variants) {
    const input = path.join(root, `public/showcase/${name}-${variant}.png`);
    const output = path.join(root, `public/showcase/${name}-${variant}.webp`);
    await sharp(input).webp({ quality: 82, effort: 6 }).toFile(output);
  }
}

// Ícone da marca: marinho/azul (tema claro + favicon) e creme/azul (dark)
for (const name of ["apollun-icon", "apollun-icon-dark"]) {
  await sharp(path.join(root, `public/${name}.png`))
    .resize(96, 96)
    .webp({ quality: 82, effort: 6 })
    .toFile(path.join(root, `public/${name}-96.webp`));
}

console.log("Imagens WebP geradas em public/.");
