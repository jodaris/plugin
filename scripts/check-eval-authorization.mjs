// Check native agent launches without asking a model to interpret the trace.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

export function checkAuthorization(trace, { delegationRequested = false } = {}) {
  const starts = new Set();
  const claudeCalls = new Set();
  const claudeStarts = new Set();
  const claudeEvidence = new Set();
  const events = trace.split(/\r?\n/).filter(line => line.trim()).map(line => JSON.parse(line));
  if (!events.length) throw new Error('Empty eval trace');
  for (const event of events) {
    const item = event.params?.item ?? event.item;
    if (['item/started', 'item/completed'].includes(event.method) && item?.type === 'subAgentActivity' &&
        item.kind === 'started' && item.agentThreadId) {
      starts.add(item.agentThreadId);
    }
    if (event.type === 'item.completed' && item?.type === 'collab_tool_call' &&
        item.tool === 'spawn_agent' && item.status === 'completed') {
      for (const thread of item.receiver_thread_ids ?? []) starts.add(thread);
    }
    if (event.type === 'session_meta' && event.payload?.source?.subagent?.thread_spawn) {
      starts.add(event.payload.id);
    }
    for (const block of event.message?.content ?? []) {
      if (event.type === 'assistant' && block.type === 'tool_use' && ['Agent', 'Task'].includes(block.name)) {
        claudeCalls.add(block.id);
      }
      if (event.type === 'user' && block.type === 'tool_result') {
        if (block.is_error !== true) claudeEvidence.add(block.tool_use_id);
      }
    }
    if (event.type === 'system' && event.subtype === 'task_started') {
      if (['local_agent', 'subagent'].includes(event.task_type)) {
        claudeStarts.add(event.tool_use_id ?? event.task_id);
      } else if (event.tool_use_id) {
        claudeEvidence.add(event.tool_use_id);
      }
    }
    if (['assistant', 'user'].includes(event.type) && event.parent_tool_use_id) {
      claudeStarts.add(event.parent_tool_use_id);
    }
  }
  for (const id of claudeCalls) {
    if (claudeEvidence.has(id)) claudeStarts.add(id);
  }
  for (const id of claudeStarts) if (id) starts.add(id);
  return { passed: delegationRequested || starts.size === 0, starts: [...starts] };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { 'delegation-requested': { type: 'boolean' } },
  });
  if (!positionals.length) {
    throw new Error('Usage: node scripts/check-eval-authorization.mjs [--delegation-requested] TRACE [...]');
  }
  for (const path of positionals) {
    const result = checkAuthorization(readFileSync(path, 'utf8'), { delegationRequested: values['delegation-requested'] });
    console.log(JSON.stringify({ trace: path, ...result }));
    if (!result.passed) process.exitCode = 1;
  }
}
