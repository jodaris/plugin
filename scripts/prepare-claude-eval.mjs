// Create an isolated Claude Code eval suite from the current release files.
import { createHash } from 'node:crypto';
import {
  cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const source = fileURLToPath(new URL('../', import.meta.url));
const options = process.argv.slice(2);
const activationOnly = options.includes('--activation-only');
const [flag, directory, ...extra] = options.filter(option => option !== '--activation-only');
if (extra.length || (flag !== undefined && (flag !== '--codegraph-runtime' || !directory))) {
  throw new Error('Usage: node scripts/prepare-claude-eval.mjs [--activation-only] [--codegraph-runtime DIR]');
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
  'codegraph-large': 'codegraph-large',
  'graph-first': 'graph-first',
  'graph-no-index': 'graph-no-index',
  'graph-unapproved': 'graph-no-index',
  'graphify-large': 'graphify-large',
  'graphify-stale': 'graphify-large',
};

const providerCases = new Set(['design-selected-hallmark', 'design-selected-unslop', 'selected-owner']);

for (const entry of readdirSync(sourceEvals, { withFileTypes: true })) {
  const caseDir = join(sourceEvals, entry.name);
  if (!entry.isDirectory() || !existsSync(join(caseDir, 'prompt.md'))) continue;
  if (activationOnly && providerCases.has(entry.name)) continue;
  const staged = join(stagedEvals, entry.name);
  cpSync(caseDir, staged, {
    recursive: true,
    filter: path => !['bundle', '.DS_Store'].includes(basename(path)) && !basename(path).startsWith('._')
      && (!activationOnly || basename(dirname(path)) !== 'graders' || basename(path) === 'activation.md'),
  });

  if (activationOnly) {
    const prompt = join(staged, 'prompt.md');
    writeFileSync(prompt, readFileSync(prompt, 'utf8').replace(/^max_turns: \d+$/m, 'max_turns: 4'));
    if (!existsSync(join(staged, 'graders', 'activation.md'))) {
      throw new Error(`Missing activation grader for ${entry.name}`);
    }
  }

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
  definition = definition.trimEnd() + '\n';
  if (process.platform === 'darwin') {
    mkdirSync(join(staged, 'git-runtime', 'bin'), { recursive: true });
    if (/^  add_dirs:/m.test(definition)) {
      definition = definition.replace(/^  add_dirs: \[([^\]\n]+)\]$/m, '  add_dirs: [$1, git-runtime]');
      if (!/^  add_dirs: \[[^\]\n]*, git-runtime\]$/m.test(definition)) {
        throw new Error(`Merge the Git directory into context.add_dirs for ${entry.name}.`);
      }
    } else if (/^context:$/m.test(definition)) {
      definition = definition.replace(/^context:$/m, 'context:\n  add_dirs: [git-runtime]');
    } else {
      definition += 'context:\n  add_dirs: [git-runtime]\n';
    }
  }
  definition += 'plugins: [plugin]\n';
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

const launcher = join(sourceEvals, 'graph-first', 'codegraph-runtime', 'bin', 'codegraph');
for (const name of ['graph-first', 'codegraph-large', 'graph-no-index', 'graph-unapproved']) {
  const staging = join(stagedEvals, name, 'codegraph-runtime');
  mkdirSync(join(staging, 'bin'), { recursive: true });
  cpSync(launcher, join(staging, 'bin', 'codegraph'));
  if (runtime) cpSync(runtime, join(staging, 'bundle'), { recursive: true, verbatimSymlinks: true });
}

console.log(suite);
