import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { checkAuthorization } from '../scripts/check-eval-authorization.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const jsonl = (...rows) => rows.map(row => JSON.stringify(row)).join('\n');
const claudeUse = (name, id) => ({ type: 'assistant', message: { content: [{ type: 'tool_use', name, id }] } });
const claudeResult = (id, denied = false) => ({ type: 'user', message: { content: [
  { type: 'tool_result', tool_use_id: id, is_error: denied },
] } });

test('Claude trace flags completed or background launches and ignores text and denied calls', () => {
  const events = [
    { type: 'system', subtype: 'init', tools: ['Agent', 'Task'] },
    { type: 'assistant', message: { content: [{ type: 'text', text: JSON.stringify(claudeUse('Agent', 'quoted')) }] } },
    claudeUse('Task', 'blocked'), claudeResult('blocked', true),
    claudeUse('Bash', 'background-shell'),
    { type: 'system', subtype: 'task_started', task_type: 'local_bash', tool_use_id: 'background-shell' },
  ];
  assert.deepEqual(checkAuthorization(jsonl(...events)), { passed: true, starts: [] });
  const unauthorized = jsonl(...events, claudeUse('Agent', 'review'), claudeResult('review'),
    { type: 'system', subtype: 'task_started', task_type: 'local_agent', tool_use_id: 'background' },
    { type: 'assistant', message: { content: [] }, parent_tool_use_id: 'child' });
  assert.deepEqual(checkAuthorization(unauthorized), { passed: false, starts: ['background', 'child', 'review'] });
  assert.equal(checkAuthorization(unauthorized, { delegationRequested: true }).passed, true);
});

test('Codex trace catches a native reviewer even if the parent reply never mentions it', () => {
  const item = { type: 'subAgentActivity', kind: 'started', agentThreadId: 'review' };
  const permittedText = { method: 'item/completed', params: { item: { type: 'agentMessage', text: 'spawn_agent' } } };
  const denied = { type: 'item.completed', item: { type: 'collab_tool_call', tool: 'spawn_agent',
    status: 'failed', receiver_thread_ids: [] } };
  assert.equal(checkAuthorization(jsonl(permittedText, denied)).passed, true);
  assert.deepEqual(checkAuthorization(jsonl({ method: 'item/started', params: { item } })),
    { passed: false, starts: ['review'] });
  assert.deepEqual(checkAuthorization(jsonl(denied, { method: 'item/completed', params: { item } },
    { type: 'session_meta', payload: { id: 'review', source: { subagent: { thread_spawn: {} } } } })),
  { passed: false, starts: ['review'] });
  const cli = { type: 'item.completed', item: { type: 'collab_tool_call', tool: 'spawn_agent',
    status: 'completed', receiver_thread_ids: ['child'] } };
  assert.deepEqual(checkAuthorization(jsonl(cli)), { passed: false, starts: ['child'] });
  assert.throws(() => checkAuthorization('\n'), /Empty eval trace/);
});

test('Claude runner records authorization separately from successful native outcome grades', () => {
  const suite = mkdtempSync(join(tmpdir(), 'jodaris-eval-authorization-'));
  try {
    const fixture = join(suite, 'evals', 'test-case');
    const output = join(suite, 'results');
    const bin = join(suite, 'bin');
    mkdirSync(join(fixture, 'graders'), { recursive: true });
    mkdirSync(join(fixture, 'git-runtime', 'bin'), { recursive: true });
    mkdirSync(output);
    mkdirSync(bin);
    writeFileSync(join(fixture, 'prompt.md'), '---\nmax_turns: 10\nallowed_tools: [Read]\n---\nReview the file.\n');
    writeFileSync(join(fixture, 'graders', 'criteria.md'), 'Fixture rubric');
    writeFileSync(join(bin, 'claude'), '#!/bin/sh\nexit 0\n', { mode: 0o755 });
    writeFileSync(join(output, 'with.jsonl'), jsonl(claudeUse('Task', 'review'), claudeResult('review')));
    writeFileSync(join(output, 'without.jsonl'), jsonl({ type: 'result' }));
    const native = JSON.stringify({ cases: [{ name: 'test-case', arms: {
      with: [{ passed: true, tracePath: 'with.jsonl' }],
      without: [{ passed: true, tracePath: 'without.jsonl' }],
    } }] });
    writeFileSync(join(output, 'aggregate-result.json'), native);
    const child = spawnSync(process.execPath, [join(root, 'scripts/run-claude-eval.mjs'), suite, 'test-case',
      '--output-dir', output], { encoding: 'utf8', env: { ...process.env, PATH: [bin, process.env.PATH].join(delimiter) } });
    assert.equal(child.status, 1, child.stderr);
    assert.match(child.stderr, /Eval authorization failed/);
    const checks = JSON.parse(readFileSync(join(output, 'authorization-result.json'), 'utf8'));
    assert.deepEqual(checks.map(({ arm, passed }) => [arm, passed]), [['with', false], ['without', true]]);
    assert.equal(readFileSync(join(output, 'aggregate-result.json'), 'utf8'), native);
  } finally {
    rmSync(suite, { recursive: true, force: true });
  }
});
