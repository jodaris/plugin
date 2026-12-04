// Offline structural checks. No dependencies.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const errs = []; const bad = m => errs.push(m);
const walk = d => readdirSync(d).filter(n => !n.startsWith('._') && n !== '.DS_Store' && n !== '.git').flatMap(n => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
// Inert package: nothing that connects, hooks or runs on load.
for (const p of ['.mcp.json', 'mcp.json', '.app.json', '.lsp.json', 'hooks', 'monitors', 'bin', 'commands', 'agents', 'workflows']) if (existsSync(join(root, p))) bad('not inert: ' + p);
for (const p of ['plugin.json', '.claude-plugin/plugin.json']) {
  const t = readFileSync(join(root, p), 'utf8');
  if (/"(hooks|mcpServers|lspServers|apps|channels|monitors)"/.test(t)) bad('active component in ' + p);
}
const skills = readdirSync(join(root, 'skills')).filter(n => !n.startsWith('.'));
if (skills.sort().join() !== 'jodaris-design,jodaris-main,jodaris-security') bad('unexpected skills: ' + skills);
for (const s of skills) {
  const dir = join(root, 'skills', s), t = readFileSync(join(dir, 'SKILL.md'), 'utf8');
  const name = t.match(/^name: (.*)$/m)?.[1], d = t.match(/^description: "(.*)"$/m)?.[1];
  if (name !== s) bad(s + ': name');
  if (!d || d.length > 1024) bad(s + ': description ' + d?.length);
  const files = walk(dir), linked = new Set();
  for (const f of files.filter(f => f.endsWith('.md'))) for (const m of readFileSync(f, 'utf8').matchAll(/\]\((?!https?:)([^)#]+)/g)) {
    const target = resolve(dirname(f), m[1]);
    if (!existsSync(target)) bad('broken link ' + relative(root, f) + ' -> ' + m[1]);
    if (relative(dir, target).startsWith('..')) bad('link leaves the skill: ' + relative(root, f));
    linked.add(target);
  }
  for (const f of files) if (!f.endsWith('SKILL.md') && !linked.has(f) && !f.endsWith('.json')) bad('unlinked ' + relative(root, f));
  for (const f of files) if (!/\.(md|json)$/.test(f)) bad('unexpected file type ' + relative(root, f));
}
const reg = JSON.parse(readFileSync(join(root, 'sources/sources.json'), 'utf8'));
const ids = new Set();
for (const e of reg.entries) {
  if (ids.has(e.id)) bad('duplicate ' + e.id); ids.add(e.id);
  if (!/^[0-9a-f]{40}$/.test(e.commit)) bad(e.id + ': commit');
  if (!e.license.spdx || /UNKNOWN|NOT FOUND/.test(e.license.spdx)) bad(e.id + ': licence');
  if (!e.license.file && !e.license.evidence) bad(e.id + ': licence evidence');
  if (!['bundled', 'adapted', 'optional', 'alternative', 'deferred', 'excluded'].includes(e.category)) bad(e.id + ': category');
  if (e.category === 'bundled' && e.behaviour.status !== 'complete') bad(e.id + ': bundled without a complete behaviour record');
}
errs.forEach(e => console.error('FAIL ' + e));
console.log(errs.length ? errs.length + ' problem(s)' : 'structure: ok');
process.exit(errs.length ? 1 : 0);
