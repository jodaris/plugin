// Builds a pinned, self-contained release snapshot for projects that vendor JODARIS.
// node scripts/bundle.mjs --out DIR [--version X.Y.Z[-prerelease]] [--repository OWNER/REPO]
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, existsSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { digestFileList, sha256 } from './skill-digest.mjs';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const meta = JSON.parse(readFileSync(join(root, 'packaging/plugin.meta.json'), 'utf8'));
const option = (name, fallback) => process.argv.includes(name) ? process.argv[process.argv.indexOf(name) + 1] : fallback;
const version = option('--version', meta.version), repository = option('--repository', 'jodaris/skills');
const semverPart = '(?:0|[1-9]\\d*)';
const prereleasePart = `(?:${semverPart}|[0-9A-Za-z-]*[A-Za-z-][0-9A-Za-z-]*)`;
const versionPattern = new RegExp(`^${semverPart}\\.${semverPart}\\.${semverPart}(?:-${prereleasePart}(?:\\.${prereleasePart})*)?$`);
if (!versionPattern.test(version ?? '')) { console.error('pass --version X.Y.Z or X.Y.Z-prerelease'); process.exit(1); }
if (!/^[\w.-]+\/[\w.-]+$/.test(repository ?? '')) { console.error('pass --repository OWNER/REPO'); process.exit(1); }
const o = process.argv.indexOf('--out'), dir = o < 0 ? '' : resolve(process.argv[o + 1] ?? '');
if (!dir || !relative(root, dir).startsWith('..')) { console.error('pass --out DIR, outside the plugin folder'); process.exit(1); }
const out = join(dir, 'jodaris-skills-' + version);
if (existsSync(out)) { console.error('exists: ' + out); process.exit(1); }
const license = readFileSync(join(root, 'LICENSE'));
const walk = (d, p = '') => readdirSync(d).filter(n => !n.startsWith('.')).sort().flatMap(n => statSync(join(d, n)).isDirectory() ? walk(join(d, n), p + n + '/') : [p + n]);
const j = o => JSON.stringify(o, null, 2) + '\n', files = new Map(), put = (p, b) => files.set(p, Buffer.from(b));
const ids = readdirSync(join(root, 'skills')).filter(n => n.startsWith('jodaris-')).sort();
for (const id of ids) {
  for (const f of walk(join(root, 'skills', id))) { const b = readFileSync(join(root, 'skills', id, f)); put(`src/${id}/${f}`, b); for (const c of ['codex', 'claude']) put(`${c}/${id}/skills/${id}/${f}`, b); }
  const header = readFileSync(join(root, 'skills', id, 'SKILL.md'), 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1];
  const description = JSON.parse(header?.match(/^description: (".*")$/m)?.[1] ?? 'null');
  if (!description) throw new Error(`Expected a description for ${id}`);
  const m = j({ name: id, version, description, author: meta.author, license: meta.license });
  put(`codex/${id}/plugin.json`, m); put(`codex/${id}/LICENSE`, license); put(`claude/${id}/.claude-plugin/plugin.json`, m); put(`claude/${id}/LICENSE`, license);
}
put('LICENSE', license);
put('README.md', `# JODARIS skills ${version}\n\nGenerated from the JODARIS plugin ${meta.version}. Do not edit.\n`);
put('package.json', j({ name: 'jodaris-skills', version, private: true, license: 'MIT' }));
put('catalog.json', j({ version, plugins: ids.map(id => ({ id })) }));
put('.claude-plugin/marketplace.json', j({ name: 'jodaris-skills', owner: meta.author, plugins: ids.map(id => ({ name: id, source: `./claude/${id}` })) }));
for (const d of ['scripts', 'tests', '.github/workflows']) put(`${d}/README.md`, 'Intentionally empty in this generated snapshot.\n');
const list = [...files].sort(([a], [b]) => a < b ? -1 : 1).map(([path, b]) => ({ path, sha256: sha256(b), bytes: b.length }));
const manifest = { schemaVersion: 1, kind: 'jodaris-skills', repository, version, digest: digestFileList(list), plugins: ids, files: list };
for (const [p, b] of [...files, ['skills-release.json', j(manifest)]]) { mkdirSync(dirname(join(out, p)), { recursive: true }); writeFileSync(join(out, p), b); }
console.log(`${out}\ndigest ${manifest.digest}\n${list.length} files`);
