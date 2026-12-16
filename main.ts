// main.ts — hand the game in: copy game/ and screenshots/ to the output
// directory and write dossier.json with the kit's buildDossier library.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// The output directory itself may be a mount point: never remove or chmod it,
// only clear what a previous run left inside.
if (!existsSync(out)) mkdirSync(out, { recursive: true, mode: 0o755 });
for (const name of readdirSync(out)) {
  rmSync(join(out, name), { recursive: true, force: true });
}

for (const part of ['game', 'screenshots']) {
  const dest = join(out, part);
  mkdirSync(dest, { mode: 0o755 });
  cpSync(join(here, part), dest, { recursive: true });
}

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(out, 'dossier.json'), dossier, { mode: 0o644 });
console.log(`handed in game/ + screenshots/ + dossier.json (${dossier.length} bytes) to ${out}`);
