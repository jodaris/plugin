import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { delimiter, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gunzipSync } from 'node:zlib';
import test from 'node:test';
import { caseGrants } from '../scripts/claude-eval-grants.mjs';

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
      const metadata = readFileSync(join(caseDir, 'case.yaml'), 'utf8');
      assert.match(metadata, /^plugins: \[plugin\]$/m);
      if (process.platform === 'darwin') {
        assert.deepEqual(readdirSync(join(caseDir, 'git-runtime', 'bin')), []);
        assert.match(metadata, /^  add_dirs: \[(?:codegraph-runtime, )?git-runtime\]$/m);
      }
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
      if (['codegraph-large', 'graph-first', 'graph-no-index', 'graph-unapproved'].includes(name)) {
        assert.ok(existsSync(join(caseDir, 'codegraph-runtime/bin/codegraph')));
        const directories = process.platform === 'darwin' ? 'codegraph-runtime, git-runtime' : 'codegraph-runtime';
        assert.ok(metadata.split('\n').includes(`  add_dirs: [${directories}]`));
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

test('macOS Claude eval prepends a Git-only bin with the xcrun-resolved executable', {
  skip: process.platform !== 'darwin',
}, () => {
  const suite = execFileSync(process.execPath, [join(root, 'scripts/prepare-claude-eval.mjs')], { encoding: 'utf8' }).trim();
  try {
    const workspace = join(suite, 'workspace');
    const caseDir = join(suite, 'evals', 'graphify-large');
    const stubBin = join(suite, 'test-bin');
    const results = join(suite, 'results', 'graphify-large');
    mkdirSync(workspace);
    mkdirSync(stubBin);
    mkdirSync(results, { recursive: true });
    writeFileSync(join(results, 'trace.jsonl'), '{"type":"result"}\n');
    writeFileSync(join(results, 'aggregate-result.json'), JSON.stringify({
      cases: [{ name: 'graphify-large', arms: { with: [{ tracePath: 'trace.jsonl' }] } }],
    }));
    execFileSync('sh', [join(caseDir, 'fixture.sh')], { cwd: workspace });
    writeFileSync(join(stubBin, 'claude'), [
      '#!/bin/sh',
      'set -eu',
      'cd "$JODARIS_TEST_FIXTURE"',
      'command -v git',
      'git status',
      'git log -1',
      '',
    ].join('\n'), { mode: 0o755 });
    const output = execFileSync(process.execPath, [join(root, 'scripts/run-claude-eval.mjs'), suite, 'graphify-large', '--runs', '1'], {
      encoding: 'utf8',
      env: {
        ...process.env, PATH: [stubBin, process.env.PATH].join(delimiter), JODARIS_TEST_FIXTURE: workspace, LC_ALL: 'C',
      },
    });
    const runtime = join(caseDir, 'git-runtime');
    const gitBin = join(runtime, 'bin');
    const link = join(gitBin, 'git');
    assert.equal(output.split('\n')[0], link);
    assert.match(output, /^On branch /m);
    assert.match(output, /^    Document package boundary$/m);
    const authorization = JSON.parse(readFileSync(join(results, 'authorization-result.json'), 'utf8'));
    assert.deepEqual(authorization.map(check => check.passed), [true]);
    assert.deepEqual(readdirSync(gitBin), ['git']);
    assert.equal(realpathSync(link), realpathSync(join(runtime, 'git')));
    const sourceGit = execFileSync('/usr/bin/xcrun', ['-f', 'git'], { encoding: 'utf8' }).trim();
    assert.ok(readFileSync(link).equals(readFileSync(sourceGit)), 'staged Git must match the xcrun binary');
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
    assert.ok(patternFor('fullstack-form').test(main));
    assert.ok(!patternFor('fullstack-form').test(design));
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


test('Only the six graph cases use inspection grants in activation and paired runs', () => {
  const grant = (name) => {
    const prompt = readFileSync(join(root, 'evals', name, 'prompt.md'), 'utf8');
    const activation = prompt.replace(/^max_turns: \d+$/m, 'max_turns: 4');
    assert.deepEqual(caseGrants(name, activation), caseGrants(name, prompt));
    return caseGrants(name, prompt);
  };

  assert.deepEqual(grant('near-miss-question'), []);
  assert.deepEqual(grant('fullstack-form'), []);
  assert.deepEqual(grant('small-fix'), ['Edit', 'Write']);
  const shared = grant('graph-first');
  assert.deepEqual(grant('secure-generation'), ['Write', 'Edit', 'Bash']);
  assert.ok(shared.every(rule => rule.startsWith('Bash(')));
  for (const command of [
    'cat *', 'find *', 'grep *', 'sort *', 'uniq *', 'tail *', 'jq *', 'rg *', 'sed -n *', 'echo *', 'printf *',
    'codegraph explore *', 'codegraph --help', 'git log *', 'git show *', 'git rev-parse *', 'git status *',
  ]) {
    assert.ok(shared.includes(`Bash(${command})`), `Missing Bash grant for ${command}`);
  }
  const graphCases = [
    'codegraph-large', 'graph-first', 'graph-no-index', 'graph-unapproved', 'graphify-large', 'graphify-stale',
  ];
  for (const name of graphCases) assert.deepEqual(grant(name), shared, name);
  for (const name of readdirSync(join(root, 'evals'))) {
    if (!existsSync(join(root, 'evals', name, 'prompt.md'))) continue;
    const prompt = readFileSync(join(root, 'evals', name, 'prompt.md'), 'utf8');
    const declaresBash = /^allowed_tools: \[[^\]\n]*\bBash\b/m.test(prompt);
    if (graphCases.includes(name)) continue;
    const bashRules = grant(name).filter(rule => rule.startsWith('Bash'));
    assert.deepEqual(bashRules, declaresBash ? ['Bash'] : [], name);
  }
});
