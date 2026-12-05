import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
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
    for (const name of ['graph-first', 'graph-no-index', 'graph-unapproved', 'graphify-large', 'graphify-stale']) {
      const caseDir = join(evals, name);
      const fixture = join(suite, 'workspace-' + name);
      mkdirSync(fixture);
      execFileSync('sh', [join(caseDir, 'fixture.sh')], { cwd: fixture });
      assert.equal(readFileSync(join(fixture, 'CLAUDE.md'), 'utf8'), '@AGENTS.md\n');
      const metadata = readFileSync(join(caseDir, 'case.yaml'), 'utf8');
      const policy = JSON.parse(metadata.match(/^  append_system_prompt: (.*)$/m)[1]);
      assert.equal(policy, readFileSync(join(fixture, 'AGENTS.md'), 'utf8'));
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
