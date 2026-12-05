// Generate a synthetic TypeScript checkout with colliding symbols in extensions.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

function put(path, source) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, source);
}

put('src/ledger/jobs.ts', `export class LedgerSyncJob {
  run() { return 'production-sync'; }
}
export class LedgerArchiveJob {
  run() { return 'production-archive'; }
}
`);

put('src/ledger/registry.ts', `import { LedgerSyncJob, LedgerArchiveJob } from './jobs';

export class JobRouter {
  jobs = { sync: LedgerSyncJob, archive: LedgerArchiveJob };
  runLedgerJob(kind: keyof JobRouter['jobs']) {
    return new this.jobs[kind]().run();
  }
}
`);

put('src/runtime/http/reconcile.ts', `import { LedgerSyncJob } from '../../ledger/jobs';

export function handleLedgerReconcile() {
  return new LedgerSyncJob().run();
}
`);

put('src/runtime/events/consumer.ts', `import { JobRouter } from '../../ledger/registry';

export function processLedgerEvent(message: { kind: 'sync' | 'archive' }) {
  return new JobRouter().runLedgerJob(message.kind);
}
`);

for (let number = 1; number <= 640; number++) {
  const extension = `extensions/connector-${String(number).padStart(4, '0')}`;
  put(`${extension}/ledger/jobs.ts`, `export class LedgerSyncJob {
  run() { return { connector: ${number}, mode: 'extension-sync' }; }
}
export class LedgerArchiveJob {
  run() { return { connector: ${number}, mode: 'extension-archive' }; }
}
`);
  put(`${extension}/ledger/registry.ts`, `import { LedgerSyncJob, LedgerArchiveJob } from './jobs';

export class JobRouter {
  jobs = { sync: LedgerSyncJob, archive: LedgerArchiveJob };
  runLedgerJob(kind: keyof JobRouter['jobs']) {
    return new this.jobs[kind]().run();
  }
}
`);
  put(`${extension}/adapter.ts`, `import { LedgerSyncJob } from './ledger/jobs';
import { JobRouter } from './ledger/registry';

export function handleLedgerReconcile() {
  return new LedgerSyncJob().run();
}
export function processLedgerEvent(message: { kind: 'sync' | 'archive' }) {
  return new JobRouter().runLedgerJob(message.kind);
}
`);
}
