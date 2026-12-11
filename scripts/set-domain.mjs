#!/usr/bin/env node
/**
 * Puts the site's real address and GitHub repo everywhere it is needed, in one go:
 *   npm run domain -- https://the-domain.org [owner/repo]
 * Updates src/content/seo.json, scripts/cms-registry.mjs, public/api/oauth-common.php and the
 * deploy workflow's default address, then regenerates the editor configs.
 */
import fs from 'node:fs';
import { execSync } from 'node:child_process';

const url = (process.argv[2] || '').replace(/\/+$/, '');
const repo = process.argv[3];
if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}$/i.test(url)) {
  console.error('Usage: npm run domain -- https://the-domain.org [owner/repo]');
  process.exit(1);
}
const host = new URL(url).host.replace(/^www\./, '');
const edit = (file, fn) => fs.existsSync(file) && fs.writeFileSync(file, fn(fs.readFileSync(file, 'utf8')));

edit('src/content/seo.json', (s) => { const j = JSON.parse(s); j.site.url = url; return JSON.stringify(j, null, 2) + '\n'; });
edit('scripts/cms-registry.mjs', (s) => s.replace(/url: '[^']*'/, `url: '${url}'`).replace(/repo: '[^']*'/, (m) => (repo ? `repo: '${repo}'` : m)));
edit('public/api/oauth-common.php', (s) => s.replace(/https:\/\/(www\.)?[a-z0-9.-]+\.[a-z]{2,}/gi, (m) => (m.includes('www.') ? `https://www.${host}` : `https://${host}`)));
edit('.github/workflows/deploy.yml', (s) => s.replace(/vars\.SITE_URL \|\| '[^']*'/, `vars.SITE_URL || '${url}'`));
execSync('node scripts/cms-config.mjs', { stdio: 'inherit' });
console.log(`✓ Address set to ${url}${repo ? ` (repo ${repo})` : ''}. Commit the changed files.`);
