// Offline structural checks. No dependencies.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const errs = []; const bad = m => errs.push(m);
const walk = d => readdirSync(d).filter(n => !n.startsWith('._') && n !== '.DS_Store' && n !== '.git').flatMap(n => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
const reg = JSON.parse(readFileSync(join(root, 'sources/sources.json'), 'utf8'));
const repositoryKey = url => url.match(/github\.com\/([\w.-]+\/[\w.-]+)/i)?.[1].toLowerCase().replace(/\.git$/, '');
const sourcesByRepository = new Map(reg.entries.map(entry => [repositoryKey(entry.url), entry]).filter(([key]) => key));
const words = value => (value.match(/\S+/g) ?? []).length;
let descriptionCharacters = 0;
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
  descriptionCharacters += d?.length ?? 0;
  const body = t.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
  if (words(body) > 500) bad(`${s}: skill body exceeds 500 words`);
  const files = walk(dir), linked = new Set();
  for (const f of files.filter(f => f.endsWith('.md'))) {
    const markdown = readFileSync(f, 'utf8');
    if (f !== join(dir, 'SKILL.md') && words(markdown) > 750) bad(`${relative(root, f)}: reference exceeds 750 words`);
    for (const m of markdown.matchAll(/\]\((?!https?:)([^)#]+)/g)) {
      const target = resolve(dirname(f), m[1]);
      if (!existsSync(target)) bad('broken link ' + relative(root, f) + ' -> ' + m[1]);
      if (relative(dir, target).startsWith('..')) bad('link leaves the skill: ' + relative(root, f));
      linked.add(target);
    }
    for (const line of markdown.split(/\r?\n/)) {
      for (const link of line.matchAll(/https:\/\/github\.com\/[\w.-]+\/[\w.-]+/gi)) {
        const key = repositoryKey(link[0]);
        const entry = sourcesByRepository.get(key);
        if (!entry) bad(`${relative(root, f)}: GitHub source has no pin: ${key}`);
        else if (/\brecommend(?:ed|s|ing)?\b/i.test(line) && entry.behaviour.status !== 'complete') bad(`${relative(root, f)}: recommended source lacks complete behavior review: ${entry.id}`);
      }
    }
  }
  for (const f of files) if (!f.endsWith('SKILL.md') && !linked.has(f) && !f.endsWith('.json')) bad('unlinked ' + relative(root, f));
  for (const f of files) if (!/\.(md|json)$/.test(f)) bad('unexpected file type ' + relative(root, f));
}
const evalsDir = join(root, 'evals');
for (const entry of readdirSync(evalsDir, { withFileTypes: true })) {
  if (!entry.isDirectory() || entry.name.startsWith('.') || entry.name === 'results') continue;
  const dir = join(evalsDir, entry.name);
  const promptPath = join(dir, 'prompt.md');
  const prompt = existsSync(promptPath) ? readFileSync(promptPath, 'utf8') : '';
  const header = prompt.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)?.[1];
  if (!header || !/^max_turns: [1-9]\d*\s*$/m.test(header) || !/^allowed_tools: \[[^\]\n]+\]\s*$/m.test(header)) bad(`${entry.name}: eval prompt needs max_turns and allowed_tools`);
  if (!existsSync(join(dir, 'graders/criteria.md'))) bad(`${entry.name}: missing eval grader criteria`);
  const fixture = existsSync(join(dir, 'fixture.sh'));
  const casePath = join(dir, 'case.yaml');
  if (fixture !== existsSync(casePath)) bad(`${entry.name}: fixture.sh and case.yaml must appear together`);
  if (fixture && existsSync(casePath) && !/^ {2}scaffold_script: fixture\.sh\s*$/m.test(readFileSync(casePath, 'utf8'))) bad(`${entry.name}: case.yaml must reference fixture.sh`);
}
const ids = new Set();
for (const e of reg.entries) {
  if (ids.has(e.id)) bad('duplicate ' + e.id); ids.add(e.id);
  if (!/^[0-9a-f]{40}$/.test(e.commit)) bad(e.id + ': commit');
  if (!e.license.spdx || /UNKNOWN|NOT FOUND/.test(e.license.spdx)) bad(e.id + ': licence');
  if (!e.license.file && !e.license.evidence) bad(e.id + ': licence evidence');
  if (!['bundled', 'adapted', 'optional', 'alternative', 'deferred', 'excluded'].includes(e.category)) bad(e.id + ': category');
  if (!['not-reviewed', 'partial', 'complete'].includes(e.behaviour.status)) bad(e.id + ': behavior status');
  if (e.category === 'bundled' && e.behaviour.status !== 'complete') bad(e.id + ': bundled without a complete behaviour record');
}
errs.forEach(e => console.error('FAIL ' + e));
console.log(errs.length ? errs.length + ' problem(s)' : 'structure: ok');
console.log(`Estimated description tokens across the three skills: ${Math.ceil(descriptionCharacters / 4)} (characters divided by four)`);
process.exit(errs.length ? 1 : 0);
