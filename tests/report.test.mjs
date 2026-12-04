// node tests/report.test.mjs
import assert from 'node:assert';
import { validate } from '../scripts/validate-report.mjs';
const now = Date.parse('2026-11-25T01:00:00Z'), ev = [{ path: 'a.js', line: 1, detail: 'd' }];
const ok = { schemaVersion: 2, phase: 'audit', repository: 'example/app', commit: 'a'.repeat(40), skillDigest: 'b'.repeat(64), runId: '1', runAttempt: '1', complete: true, summary: 'x',
  scope: { kind: 'repository', detail: 'all', baseCommit: null, paths: [], exclusions: [] }, artifacts: [], gaps: [],
  tools: [{ name: 't', status: 'completed', version: '1', rulesVersion: null, rulesDate: null, configDigest: null, exitCode: 0, errors: [], detail: null }],
  evidence: { generatedAt: '2026-11-25T00:00:00Z', expiresAt: null }, review: { independence: 'same-context', detail: null },
  coverage: ['identity-access', 'input-output', 'secrets-supply-chain', 'deployment', 'availability', 'ai-agents'].map(category => ({ category, status: 'reviewed', detail: 'd', evidence: ev })), findings: [] };
assert.deepEqual(validate(ok, { now }), []);
assert.deepEqual(validate(ok, { now, skillDigest: 'sha256:' + ok.skillDigest }), []);
let n = 0; const rejects = (label, f, o = {}) => { const d = structuredClone(ok); f(d); assert(validate(d, { now, ...o }).length, 'accepted: ' + label); n++; };
const F = { id: '1', title: 't', verdict: 'confirmed', severity: 'high', explanation: 'e', remediation: 'r', evidence: [] };
rejects('v1', d => d.schemaVersion = 1); rejects('missing scope', d => delete d.scope); rejects('missing gaps', d => delete d.gaps); rejects('unknown field', d => d.extra = 1);
rejects('short commit', d => d.commit = 'abc'); rejects('other revision', () => {}, { commit: 'c'.repeat(40) }); rejects('change set', d => d.scope.kind = 'change-set'); rejects('paths', d => d.scope.kind = 'paths'); rejects('artifact', d => d.scope.kind = 'artifact');
rejects('other skill digest', () => {}, { skillDigest: 'sha256:' + 'c'.repeat(64) });
rejects('no exit code', d => d.tools[0].exitCode = null); rejects('failed without error', d => d.tools[0].status = 'failed'); rejects('skipped without reason', d => { d.tools[0].status = 'skipped'; d.gaps = ['g']; }); rejects('failed without gap', d => { d.tools[0].status = 'failed'; d.tools[0].errors = ['e']; });
rejects('stale', () => {}, { maxAgeHours: 0.5 }); rejects('expired', d => d.evidence.expiresAt = '2026-11-25T00:30:00Z'); rejects('future', d => d.evidence.generatedAt = '2026-11-26T00:00:00Z');
rejects('missing category', d => d.coverage.pop()); rejects('duplicate category', d => d.coverage[1].category = 'deployment'); rejects('reviewed without evidence', d => d.coverage[0].evidence = []); rejects('blocked but complete', d => d.coverage[0].status = 'blocked');
rejects('line zero', d => d.coverage[0].evidence[0].line = 0); rejects('path escape', d => d.coverage[0].evidence = [{ path: '../x', line: 1, detail: 'd' }]); rejects('confirmed without evidence', d => d.findings.push(F)); rejects('duplicate id', d => d.findings.push({ ...F, evidence: ev }, { ...F, evidence: ev }));
console.log(`report: ok (1 accepted, ${n} rejected)`);
