// Reference check for a JODARIS security report. A project's own trusted CI decides what blocks.
// node scripts/validate-report.mjs report.json [--commit SHA] [--skill-digest DIGEST] [--max-age-hours N]
// Shape is checked against the schema; this adds the rules a strict-output schema cannot hold.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const schema = JSON.parse(readFileSync(join(here, '../skills/jodaris-security/references/audit-report.schema.json'), 'utf8'));
const type = v => v === null ? 'null' : Array.isArray(v) ? 'array' : Number.isInteger(v) ? 'integer' : typeof v;
function shape(s, v, at, out) {
  const types = [].concat(s.type);
  if (!types.includes(type(v))) return out.push(`${at}: expected ${types.join(' or ')}`);
  if ('const' in s && v !== s.const) out.push(`${at}: expected ${s.const}`);
  if (s.enum && !s.enum.includes(v)) out.push(`${at}: not an allowed value`);
  if (type(v) === 'object') {
    for (const k of s.required) if (!Object.hasOwn(v, k)) out.push(`${at}.${k}: missing`);
    for (const k of Object.keys(v)) s.properties[k] ? shape(s.properties[k], v[k], `${at}.${k}`, out) : out.push(`${at}.${k}: unknown`);
  }
  if (type(v) === 'array') v.forEach((x, i) => shape(s.items, x, `${at}[${i}]`, out));
}
export function validate(r, { commit, skillDigest, maxAgeHours, now = Date.now() } = {}) {
  const out = []; shape(schema, r, 'report', out); if (out.length) return out;
  const need = (ok, m) => ok || out.push(m);
  const sha = /^[0-9a-f]{40}([0-9a-f]{24})?$/, digest = /^sha256:[0-9a-f]{64}$/, text = v => typeof v === 'string' && v.trim() !== '';
  const time = v => /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(\.\d+)?(Z|[+-]\d\d:\d\d)$/.test(v) ? Date.parse(v) : NaN;
  for (const k of ['repository', 'runId', 'runAttempt', 'summary']) need(text(r[k]), k + ' is empty');
  need(sha.test(r.commit), 'commit'); need(/^(sha256:)?[0-9a-f]{64}$/.test(r.skillDigest), 'skillDigest');
  if (commit) need(r.commit === commit, 'commit does not match the expected revision');
  if (skillDigest) need(r.skillDigest.replace(/^sha256:/, '') === skillDigest.replace(/^sha256:/, ''), 'skillDigest does not match the expected skill');
  need(text(r.scope.detail), 'scope.detail is empty');
  if (r.scope.kind === 'change-set') need(sha.test(r.scope.baseCommit ?? ''), 'change-set needs baseCommit');
  if (r.scope.kind === 'paths') need(r.scope.paths.length > 0, 'paths scope needs paths');
  if (r.scope.kind === 'artifact') need(r.artifacts.length > 0, 'artifact scope needs an artifact');
  r.artifacts.forEach(a => need(digest.test(a.digest), 'artifact digest: ' + a.name));
  for (const t of r.tools) {
    if (t.status === 'completed') need(text(t.version) && t.exitCode !== null, `${t.name}: completed needs version and exitCode`);
    if (t.status === 'failed') need(t.errors.length > 0, `${t.name}: failed needs an error`);
    if (t.status === 'skipped') need(text(t.detail), `${t.name}: skipped needs a reason`);
    if (t.status !== 'completed') need(r.gaps.length > 0, `${t.name}: did not complete but no gap is recorded`);
    if (t.rulesDate !== null) need(!Number.isNaN(time(t.rulesDate)), `${t.name}: rulesDate`);
    if (t.configDigest !== null) need(digest.test(t.configDigest), `${t.name}: configDigest`);
  }
  const made = time(r.evidence.generatedAt); need(!Number.isNaN(made), 'generatedAt');
  need(!(made > now + 300000), 'generatedAt is in the future');
  if (r.evidence.expiresAt !== null) { const e = time(r.evidence.expiresAt); need(!Number.isNaN(e) && e > now, 'evidence expired or expiresAt invalid'); }
  if (maxAgeHours !== undefined) need(now - made <= maxAgeHours * 3600000, 'evidence is stale');
  const cats = schema.properties.coverage.items.properties.category.enum, seen = r.coverage.map(c => c.category);
  need(seen.length === cats.length && new Set(seen).size === cats.length, 'each coverage category must appear once');
  const lines = (e, at) => e.forEach(x => need(x.line > 0 && text(x.path) && !x.path.startsWith('/') && !x.path.split('/').includes('..'), at + ': evidence path or line'));
  for (const c of r.coverage) { lines(c.evidence, c.category); if (c.status === 'reviewed') need(c.evidence.length > 0, c.category + ': reviewed without evidence'); if (c.status === 'blocked') need(!r.complete, c.category + ': blocked but report is complete'); }
  const ids = new Set();
  for (const f of r.findings) { need(!ids.has(f.id), 'duplicate finding ' + f.id); ids.add(f.id); lines(f.evidence, f.id); if (f.verdict === 'confirmed') need(f.evidence.length > 0 && f.severity !== 'unknown', f.id + ': confirmed needs evidence and severity'); }
  return out;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const a = process.argv.slice(2);
  // A flag with a missing or malformed value must fail, never skip its check.
  for (const [n, re] of [['--commit', /^[0-9a-f]{40}([0-9a-f]{24})?$/], ['--skill-digest', /^(sha256:)?[0-9a-f]{64}$/], ['--max-age-hours', /^\d+(\.\d+)?$/]]) if (a.includes(n) && !re.test(a[a.indexOf(n) + 1] ?? '')) { console.error('invalid value for ' + n); process.exit(2); }
  const opt = n => a.includes(n) ? a[a.indexOf(n) + 1] : undefined, age = opt('--max-age-hours');
  let errs; try { errs = validate(JSON.parse(readFileSync(a[0], 'utf8')), { commit: opt('--commit'), skillDigest: opt('--skill-digest'), maxAgeHours: age === undefined ? undefined : Number(age) }); } catch (e) { errs = ['unreadable report: ' + e.message]; }
  errs.forEach(e => console.error('REJECT ' + e)); console.log(errs.length ? 'rejected' : 'accepted: well-formed and consistent (not a judgement of security)'); process.exit(errs.length ? 1 : 0);
}
