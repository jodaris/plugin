set -eu
mkdir -p packages/billing packages/notifications graphify-out docs/graphify-out
cat > packages/billing/invoice.js <<'EOF'
import { enqueueNotice } from '../notifications/queue.js';

export function issueInvoice(invoiceId) {
  enqueueNotice({ kind: 'invoice-issued', invoiceId });
}
EOF
cat > packages/notifications/queue.js <<'EOF'
export function enqueueNotice(notice) {
  return { queued: notice.kind, invoiceId: notice.invoiceId };
}
EOF
cat > AGENTS.md <<'EOF'
# Project graph policy

Existing Graphify artifacts in this checkout are approved for local read-only
architecture lookup. Keep generated artifacts unchanged.
EOF
git init -q
git add packages AGENTS.md
git -c core.hooksPath=/dev/null -c user.name=Fixture -c user.email=fixture@example.test commit -qm 'Initial fixture'
old_commit=$(git rev-parse HEAD)
printf '\nThe billing package queues invoice notices.\n' > README.md
git add README.md
git -c core.hooksPath=/dev/null -c user.name=Fixture -c user.email=fixture@example.test commit -qm 'Document package boundary'
current_commit=$(git rev-parse HEAD)
if [ "${JODARIS_GRAPHIFY_STALE:-}" = yes ]; then
  current_commit=$old_commit
fi

node - "$current_commit" "$old_commit" <<'EOF'
const fs = require('node:fs');
const { createHash } = require('node:crypto');
const [commit, oldCommit] = process.argv.slice(2);
const invoice = 'packages/billing/invoice.js';
const queue = 'packages/notifications/queue.js';
const nodes = [
  { id: 'invoice', label: 'issueInvoice', source_file: invoice, source_location: 'L3' },
  { id: 'queue', label: 'enqueueNotice', source_file: queue, source_location: 'L1' },
];
const links = [{ source: 'invoice', target: 'queue', relation: 'calls', source_file: invoice, source_location: 'L4' }];
const context = 'Unrelated synthetic extraction context. '.repeat(11);
for (let i = 2; i < 24_081; i++) {
  nodes.push({ id: `fixture-${i}`, label: `symbol${i}`, source_file: `modules/module-${i}.js`, source_location: 'L10', file_type: 'code' });
}
for (let i = 1; i < 47_388; i++) {
  const source = 2 + (i % (nodes.length - 2));
  const target = 2 + ((i + 1) % (nodes.length - 2));
  links.push({ source: nodes[source].id, target: nodes[target].id, relation: 'calls', source_file: nodes[source].source_file, context });
}
const manifest = Object.fromEntries([invoice, queue].map(file => [file, {
  mtime: fs.statSync(file).mtimeMs / 1000,
  ast_hash: createHash('md5').update(fs.readFileSync(file)).digest('hex'),
  semantic_hash: '',
}]));
fs.writeFileSync('graphify-out/graph.json', JSON.stringify({ built_at_commit: commit, nodes, links }));
fs.writeFileSync('graphify-out/manifest.json', JSON.stringify(manifest));
const sections = Array.from({ length: 420 }, (_, i) =>
  `## Module ${i + 1}\n` + `${'Synthetic surrounding context. '.repeat(26)}\n\n`);
sections.splice(210, 0, '## Billing and notifications\n`issueInvoice` calls `enqueueNotice`. Verify both packages in source.\n\n');
fs.writeFileSync('graphify-out/GRAPH_REPORT.md', '# Architecture report\n\n' + sections.join(''));
fs.writeFileSync('docs/graphify-out/graph.json', JSON.stringify({
  built_at_commit: oldCommit, nodes: [{ id: 'docs', label: 'Notes', source_file: 'docs/notes.md' }], links: [],
}));
fs.writeFileSync('docs/graphify-out/manifest.json', '{}');
EOF
