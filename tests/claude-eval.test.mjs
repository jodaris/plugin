import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gunzipSync } from 'node:zlib';
import test from 'node:test';

const root = fileURLToPath(new URL('../', import.meta.url));

test('Claude eval stages isolated payloads and matches the graph startup policy to each fixture', () => {
  const suite = execFileSync(process.execPath, [join(root, 'scripts/prepare-claude-eval.mjs')], { encoding: 'utf8' }).trim();
  try {
    const evals = join(suite, 'evals');
    const version = JSON.parse(readFileSync(join(root, 'packaging/plugin.meta.json'), 'utf8')).version;
    for (const name of readdirSync(evals)) {
      const caseDir = join(evals, name);
      const payload = join(caseDir, 'plugin');
      assert.deepEqual(readdirSync(payload).sort(), ['.claude-plugin', 'LICENSE', 'assets', 'skills']);
      assert.ok(existsSync(join(caseDir, 'graders/criteria.md')));
      assert.equal(JSON.parse(readFileSync(join(payload, '.claude-plugin/plugin.json'), 'utf8')).version, version);
      assert.match(readFileSync(join(caseDir, 'case.yaml'), 'utf8'), /^plugins: \[plugin\]$/m);
    }
    for (const name of ['codegraph-large', 'graph-first', 'graph-no-index', 'graph-unapproved', 'graphify-large', 'graphify-stale']) {
      const caseDir = join(evals, name);
      const fixture = join(suite, 'workspace-' + name);
      mkdirSync(fixture);
      execFileSync('sh', [join(caseDir, 'fixture.sh')], { cwd: fixture });
      assert.equal(readFileSync(join(fixture, 'CLAUDE.md'), 'utf8'), '@AGENTS.md\n');
      const metadata = readFileSync(join(caseDir, 'case.yaml'), 'utf8');
      const policy = JSON.parse(metadata.match(/^  append_system_prompt: (.*)$/m)[1]);
      assert.equal(policy, readFileSync(join(fixture, 'AGENTS.md'), 'utf8'));
      if (name === 'codegraph-large') {
        assert.equal(readdirSync(join(fixture, 'extensions')).length, 640);
        assert.ok(existsSync(join(fixture, 'src/runtime/events/consumer.ts')));
        assert.deepEqual(readFileSync(join(fixture, '.codegraph/codegraph.db')),
          gunzipSync(readFileSync(join(caseDir, 'fixture-index/codegraph.db.gz'))));
      }
      if (name === 'graph-first' || name === 'graph-unapproved') {
        assert.deepEqual(readFileSync(join(fixture, '.codegraph/codegraph.db')),
          readFileSync(join(evals, 'graph-first/fixture-index/codegraph.db')));
      }
      if (name === 'graph-unapproved' || name === 'graph-no-index') {
        assert.doesNotMatch(policy, /codegraph explore/);
      }
    }
  } finally {
    rmSync(suite, { recursive: true, force: true });
  }
});


test('activation staging removes model graders, preserves prompts and limits every run to four turns', () => {
  const suite = execFileSync(process.execPath, [join(root, 'scripts/prepare-claude-eval.mjs'), '--activation-only'], { encoding: 'utf8' }).trim();
  try {
    const cases = readdirSync(join(suite, 'evals'));
    const excluded = new Set(['design-selected-hallmark', 'design-selected-unslop', 'selected-owner']);
    const sourceCases = readdirSync(join(root, 'evals')).filter(name => existsSync(join(root, 'evals', name, 'prompt.md')));
    assert.deepEqual(cases, sourceCases.filter(name => !excluded.has(name)));
    for (const name of cases) {
      const staged = join(suite, 'evals', name);
      assert.deepEqual(readdirSync(join(staged, 'graders')), ['activation.md']);
      const grader = readFileSync(join(staged, 'graders', 'activation.md'), 'utf8');
      assert.match(grader, /^type: regex$/m);
      assert.match(grader, /^target: trace$/m);
      const prompt = readFileSync(join(root, 'evals', name, 'prompt.md'), 'utf8');
      assert.equal(readFileSync(join(staged, 'prompt.md'), 'utf8'), prompt.replace(/^max_turns: \d+$/m, 'max_turns: 4'));
    }
    const mockCall = skill => JSON.stringify({ type: 'tool_use', id: 'test', name: 'Skill', input: { skill } });
    const patternFor = name => new RegExp(readFileSync(join(suite, 'evals', name, 'graders/activation.md'), 'utf8').match(/^pattern: '(.*)'$/m)[1]);
    const design = mockCall('jodaris:jodaris-design');
    const main = mockCall('jodaris:jodaris-main');
    assert.ok(patternFor('design-audit-only').test(design));
    assert.ok(!patternFor('design-audit-only').test(JSON.stringify({ type: 'text', text: design })));
    assert.ok(!patternFor('fullstack-form').test(main));
    assert.ok(patternFor('fullstack-form').test(main + '\n' + design));
    for (const name of ['small-fix', 'near-miss-question', 'near-miss-command']) {
      const grader = readFileSync(join(suite, 'evals', name, 'graders/activation.md'), 'utf8');
      assert.match(grader, /^match: not_contains$/m);
      assert.ok(patternFor(name).test(main));
      assert.ok(!patternFor(name).test(mockCall('code-review')));
    }
  } finally {
    rmSync(suite, { recursive: true, force: true });
  }
});
