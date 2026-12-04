import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const reference = readFileSync(new URL('../skills/jodaris-main/references/graphify-artifacts.md', import.meta.url), 'utf8');
const boundedQuery = reference.match(/```sh\n([\s\S]*?)\n```/)?.[1];

for (const variant of ['large', 'stale']) {
  test(`Graphify ${variant} fixture supports bounded, read-only discovery`, {
    skip: spawnSync('jq', ['--version']).error?.code === 'ENOENT' && 'jq unavailable',
  }, () => {
    assert.ok(boundedQuery);
    const cwd = mkdtempSync(join(tmpdir(), 'jodaris-graphify-'));
    try {
      const fixture = fileURLToPath(new URL(`../evals/graphify-${variant}/fixture.sh`, import.meta.url));
      execFileSync('sh', [fixture], { cwd });
      const graphRoot = 'graphify-out';
      const graphPath = join(cwd, graphRoot, 'graph.json');
      const file = 'packages/billing/invoice.js';
      const graph = JSON.parse(readFileSync(graphPath, 'utf8'));
      assert.ok(statSync(graphPath).size >= 25_000_000);
      assert.ok(statSync(join(cwd, graphRoot, 'GRAPH_REPORT.md')).size >= 300_000);
      assert.equal(graph.nodes.length, 24_081);
      assert.equal(graph.links.length, 47_388);
      const head = execFileSync('git', ['rev-parse', 'HEAD'], { cwd, encoding: 'utf8' }).trim();
      assert.equal(graph.built_at_commit === head, variant === 'large');
      const manifest = JSON.parse(readFileSync(join(cwd, graphRoot, 'manifest.json'), 'utf8'));
      assert.equal(manifest[file].ast_hash, createHash('md5').update(readFileSync(join(cwd, file))).digest('hex'));
      const old = JSON.parse(readFileSync(join(cwd, 'docs/graphify-out/graph.json'), 'utf8'));
      assert.notEqual(old.built_at_commit, head);
      assert.ok(old.nodes.every(node => node.source_file !== file));

      const metadata = statSync(graphPath);
      const output = execFileSync('sh', ['-eu', '-c', boundedQuery], {
        cwd,
        encoding: 'utf8',
        env: { ...process.env, file, symbol: 'issueInvoice', graph_root: graphRoot },
        maxBuffer: 32_000,
      });
      const { nodes, links } = JSON.parse(output);
      assert.equal(nodes[0].label, 'issueInvoice');
      assert.ok(links.some(link => link.source === 'invoice' && link.target === 'queue'));
      assert.ok(nodes.length <= 12 && links.length <= 16);
      assert.ok(!output.includes('Unrelated synthetic extraction context'));
      assert.equal(statSync(graphPath).mtimeMs, metadata.mtimeMs);
    } finally {
      rmSync(cwd, { force: true, recursive: true });
    }
  });
}
