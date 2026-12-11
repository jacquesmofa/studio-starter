#!/usr/bin/env node
/**
 * Installs one of the starter kits into this site:  npm run kit -- community | salon | ministry
 *
 * A kit = the pages, content, menu, starting tokens and editor labels for one kind of client.
 * The engine (src/lib, src/components, scripts, server files, workflows) is shared and never
 * replaced. Run it ONCE, right after creating a new site from the template: it removes the
 * kits/ folder afterwards so the new site only carries what it uses (--keep leaves it).
 */
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const root = process.cwd();
const name = process.argv[2];
const keep = process.argv.includes('--keep');
const kitsDir = path.join(root, 'kits');
const available = fs.existsSync(kitsDir) ? fs.readdirSync(kitsDir).filter((d) => fs.statSync(path.join(kitsDir, d)).isDirectory()) : [];
if (!name || !available.includes(name)) {
  console.error(`Usage: npm run kit -- <${available.join(' | ') || 'no kits left in this repo'}>`);
  process.exit(1);
}

// Files and folders that belong to a kit (everything else is the shared engine).
const OWNED = ['src/pages', 'src/content', 'src/kit.ts', 'src/routes.ts', 'src/theme.css', 'scripts/cms-registry.mjs', 'PLACEHOLDERS.md'];
for (const rel of OWNED) fs.rmSync(path.join(root, rel), { recursive: true, force: true });
fs.cpSync(path.join(kitsDir, name), root, { recursive: true });
fs.writeFileSync(path.join(root, '.kit'), `${name}\n`);

if (!keep) {
  fs.rmSync(kitsDir, { recursive: true, force: true });
  fs.rmSync(path.join(root, '.github/workflows/kits-check.yml'), { force: true });
  fs.rmSync(path.join(root, '.github/workflows/kits-preview.yml'), { force: true });
}
execSync('node scripts/cms-config.mjs', { stdio: 'inherit' });
console.log(`\n✓ "${name}" kit installed.${keep ? '' : ' The kits/ folder was removed (this site keeps only what it uses).'}\n  Next: npm run domain -- https://the-domain.org  ·  then make the look the client's own (src/theme.css, brand-dna.md).`);
