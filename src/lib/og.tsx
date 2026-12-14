import { readFile } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();

export async function ogFonts() {
  const dir = join(root, "node_modules/@fontsource/archivo/files");
  const [w200, w500, w800] = await Promise.all([
    readFile(join(dir, "archivo-latin-200-normal.woff")),
    readFile(join(dir, "archivo-latin-500-normal.woff")),
    readFile(join(dir, "archivo-latin-800-normal.woff")),
  ]);
  return [
    { name: "Archivo", data: w200, weight: 200 as const, style: "normal" as const },
    { name: "Archivo", data: w500, weight: 500 as const, style: "normal" as const },
    { name: "Archivo", data: w800, weight: 800 as const, style: "normal" as const },
  ];
}

/** Reads a file from src/assets/og as a data URL (the OG renderer does not read WebP). */
export async function ogAsset(file: string) {
  const data = await readFile(join(root, "src/assets/og", file));
  const type = file.endsWith(".png") ? "image/png" : "image/jpeg";
  return `data:${type};base64,${data.toString("base64")}`;
}

export const ogSize = { width: 1200, height: 630 };
