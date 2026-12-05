// Create an isolated Claude Code eval suite from the current release files.
import { createHash } from 'node:crypto';
import {
  cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const source = fileURLToPath(new URL('../', import.meta.url));
const [flag, directory, ...extra] = process.argv.slice(2);
if (extra.length || (flag !== undefined && (flag !== '--codegraph-runtime' || !directory))) {
  throw new Error('Usage: node scripts/prepare-claude-eval.mjs [--codegraph-runtime DIR]');
}

const runtime = directory && resolve(directory);
if (runtime) {
  const expected = {
    'bin/codegraph': '8b1aead316bcbeb8797f57239d304e3b12e7368319621a67c6611cf749300703',
    'lib/package.json': '8a20053032423fa048a7be4780ba95c05de3c16e7e1a4da28ac3ebd9a5a0a2d4',
    'lib/dist/bin/codegraph.js': '8cdddd6bd2d0c15a4302a739cc9391f147ed86ada9bfcb17aabfd1f3a2c78f68',
  };
  for (const [file, digest] of Object.entries(expected)) {
    const actual = createHash('sha256').update(readFileSync(join(runtime, file))).digest('hex');
    if (actual !== digest) throw new Error(`Expected the pilot's CodeGraph 1.6.3 release files: ${file}`);
  }
  if (!existsSync(join(runtime, 'node'))) throw new Error('Supply the unpacked CodeGraph release with its Node runtime.');
}

const hostManifest = '.claude-plugin/plugin.json';
const sourceMeta = JSON.parse(readFileSync(join(source, 'packaging/plugin.meta.json'), 'utf8'));
const manifestMeta = JSON.parse(readFileSync(join(source, hostManifest), 'utf8'));
if (sourceMeta.name !== 'jodaris' || manifestMeta.name !== sourceMeta.name || manifestMeta.version !== sourceMeta.version) {
  throw new Error('The Claude manifest must match the JODARIS source version. Run node scripts/build.mjs --check.');
}

const suite = mkdtempSync(join(tmpdir(), 'jodaris-claude-eval-'));
const sourceEvals = join(source, 'evals');
const stagedEvals = join(suite, 'evals');
const fixturePolicy = {
  'graph-first': 'graph-first',
  'graph-no-index': 'graph-no-index',
  'graph-unapproved': 'graph-no-index',
  'graphify-large': 'graphify-large',
  'graphify-stale': 'graphify-large',
};

for (const entry of readdirSync(sourceEvals, { withFileTypes: true })) {
  const caseDir = join(sourceEvals, entry.name);
  if (!entry.isDirectory() || !existsSync(join(caseDir, 'prompt.md'))) continue;
  const staged = join(stagedEvals, entry.name);
  cpSync(caseDir, staged, {
    recursive: true,
    filter: path => !['bundle', '.DS_Store'].includes(basename(path)) && !basename(path).startsWith('._'),
  });

  const payload = join(staged, 'plugin');
  mkdirSync(join(payload, '.claude-plugin'), { recursive: true });
  cpSync(join(source, hostManifest), join(payload, hostManifest));
  for (const item of ['skills', 'assets', 'LICENSE']) {
    cpSync(join(source, item), join(payload, item), { recursive: true });
  }

  const metadata = join(staged, 'case.yaml');
  let definition = existsSync(metadata)
    ? readFileSync(metadata, 'utf8')
    : `schema_version: "1.1"\nname: ${entry.name}\n`;
  if (/^plugins:/m.test(definition)) {
    throw new Error(`Review the explicit plugins in ${entry.name} before staging its isolated payload.`);
  }
  definition = definition.trimEnd() + '\nplugins: [plugin]\n';
  if (Object.hasOwn(fixturePolicy, entry.name)) {
    if (/^execution:/m.test(definition)) {
      throw new Error(`Merge the graph startup policy into the execution block for ${entry.name}.`);
    }
    // Native evals suppress workspace instructions. Supply the same fixture
    // policy up front in both arms using the native case configuration.
    const policy = readFileSync(join(sourceEvals, fixturePolicy[entry.name], 'AGENTS.md'), 'utf8');
    definition += `execution:\n  append_system_prompt: ${JSON.stringify(policy)}\n`;
  }
  writeFileSync(metadata, definition);
}

if (runtime) {
  const stagedRuntime = join(stagedEvals, 'graph-first', 'codegraph-runtime', 'bundle');
  cpSync(runtime, stagedRuntime, { recursive: true, verbatimSymlinks: true });
}

console.log(suite);
