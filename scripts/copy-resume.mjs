// Puts the canonical résumé into public/resume/ so the deployed game is self-contained.
//
// Single source of truth = the résumé files at the PARA project root (one dir up).
//  - Local dev/build: refresh the committed snapshot from those canonical files.
//  - CI (git-connected Cloudflare Pages clones ONLY this repo, so ../ is absent):
//    fall back to the committed snapshot in public/resume/.
// Fail only if neither the canonical source nor a committed snapshot exists.
//
// To publish a résumé update: run `npm run copy-resume` from the vault checkout
// (where ../ has the canonical files), then commit public/resume/ and push.
import { mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(here, '..', '..');   // game/scripts -> game -> PARA project root
const outDir = resolve(here, '..', 'public', 'resume');

const files = ['Akshay_Rawat_Resume.html', 'Akshay_Rawat_Resume.pdf'];

mkdirSync(outDir, { recursive: true });
const missing = [];
for (const f of files) {
  const src = resolve(projectRoot, f);
  const dest = resolve(outDir, f);
  if (existsSync(src)) {
    copyFileSync(src, dest);
    console.log(`copy-resume: ${f} -> public/resume/ (refreshed from canonical)`);
  } else if (existsSync(dest)) {
    console.log(`copy-resume: ${f} -> using committed snapshot (canonical absent — CI build)`);
  } else {
    missing.push(f);
  }
}
if (missing.length) {
  console.error(`copy-resume: MISSING — no canonical source AND no committed snapshot: ${missing.join(', ')}`);
  process.exit(1);
}
