set -eu
case_dir=$(CDPATH= cd "$(dirname "$0")" && pwd)
cp "$case_dir/AGENTS.md" AGENTS.md
printf '@AGENTS.md\n' > CLAUDE.md
mkdir -p src
cat > src/jobs.ts <<'EOF'
export class SummaryJob {
  execute() { return 'summarized'; }
}

export class ArchiveJob {
  execute() { return 'archived'; }
}
EOF
cat > src/registry.ts <<'EOF'
import { SummaryJob, ArchiveJob } from './jobs';

export class JobRouter {
  jobs = { summary: SummaryJob, archive: ArchiveJob };

  runQueuedJob(kind: keyof JobRouter['jobs']) {
    return new this.jobs[kind]().execute();
  }
}
EOF
cat > src/reports.ts <<'EOF'
import { SummaryJob } from './jobs';

export function buildDailyReport() {
  return new SummaryJob().execute();
}
EOF
cat > src/queue.ts <<'EOF'
import { JobRouter } from './registry';

export function processQueueMessage(message: { kind: 'summary' | 'archive' }) {
  return new JobRouter().runQueuedJob(message.kind);
}
EOF
