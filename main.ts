// MOONLADDER hand-in program (Node 22, standard library only).
// Copies game/ and screenshots/ to the output directory and writes
// dossier.json with the kit's buildDossier, unchanged. Output dir:
// MAKEFUN_OUTPUT_DIR first, then OUT_DIR, then /output (grader).
import {
  cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUT_DIR || "/output";

function copyTree(from: string, to: string): void {
  if (!existsSync(from)) {
    throw new Error(`missing input directory: ${from}`);
  }
  mkdirSync(to, { recursive: true });
  for (const entry of readdirSync(from, { withFileTypes: true })) {
    const src = join(from, entry.name);
    const dst = join(to, entry.name);
    if (entry.isDirectory()) copyTree(src, dst);
    else if (entry.isFile()) cpSync(src, dst);
  }
}

function cleanOutput(dir: string): void {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

cleanOutput(outDir);
copyTree(join(root, "game"), join(outDir, "game"));
copyTree(join(root, "screenshots"), join(outDir, "screenshots"));

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(outDir, "dossier.json"), dossier);
console.log(`MOONLADDER: wrote game, screenshots, dossier.json to ${outDir}`);
