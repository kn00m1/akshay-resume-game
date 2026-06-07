// Copies the CANONICAL résumé (single source of truth, one dir up) into public/resume/
// so the deployed game is self-contained. Never edit the copies — re-run this script.
import { mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(here, '..', '..');   // game/scripts -> game -> project root
const outDir = resolve(here, '..', 'public', 'resume');

const files = ['Akshay_Rawat_Resume.html', 'Akshay_Rawat_Resume.pdf'];

mkdirSync(outDir, { recursive: true });
for (const f of files) {
  const src = resolve(projectRoot, f);
  if (!existsSync(src)) {
    console.error(`copy-resume: MISSING ${src} — cannot build without the canonical résumé.`);
    process.exit(1);
  }
  copyFileSync(src, resolve(outDir, f));
  console.log(`copy-resume: ${f} -> public/resume/`);
}
