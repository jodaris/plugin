// Launch one staged case with the same tools in activation and paired runs.
import { execFileSync, spawn } from 'node:child_process';
import {
  copyFileSync, lstatSync, mkdtempSync, readFileSync, readdirSync, readlinkSync,
  realpathSync, renameSync, rmSync, symlinkSync, writeFileSync,
} from 'node:fs';
import { delimiter, isAbsolute, join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { caseGrants } from './claude-eval-grants.mjs';
import { checkAuthorization } from './check-eval-authorization.mjs';

const { values: options, positionals: [suitePath, caseName] } = parseArgs({
  allowPositionals: true,
  options: {
    activation: { type: 'boolean' },
    runs: { type: 'string', default: '3' },
    'output-dir': { type: 'string' },
    'delegation-requested': { type: 'boolean' },
  },
});
if (!suitePath || !caseName || !/^[a-z0-9-]+$/.test(caseName) || !/^[1-9]\d*$/.test(options.runs)) {
  throw new Error('Usage: node scripts/run-claude-eval.mjs SUITE CASE [--activation] [--runs N] [--output-dir DIR] [--delegation-requested]');
}

const suite = resolve(suitePath);
const fixture = join(suite, 'evals', caseName);
const prompt = readFileSync(join(fixture, 'prompt.md'), 'utf8');
const graders = readdirSync(join(fixture, 'graders'));
const activationSuite = graders.length === 1 && graders[0] === 'activation.md' && /^max_turns: 4$/m.test(prompt);
if (Boolean(options.activation) !== activationSuite) {
  throw new Error('Use a four-turn, regex-only staged suite for --activation and a full staged suite for paired runs.');
}
const output = resolve(options['output-dir'] ?? join(suite, 'results', caseName));
const grants = caseGrants(caseName, prompt);
const args = [
  'plugin', 'eval', suite, '--case', caseName,
  '--ablation', options.activation ? 'none' : 'with-without', '--runs', options.runs, '--concurrency', '1',
  '--model', 'claude-opus-5-5', '--judge-model', 'claude-sonnet-5-5',
  '--trust-plugin', '--scaffold', '--no-publish', '--keep-temp', '--output-dir', output,
  ...(grants.length ? ['--allow-tools', ...grants] : []),
];

const paths = [join(fixture, 'codegraph-runtime', 'bin'), process.env.PATH];
if (process.platform === 'darwin') {
  const git = execFileSync('/usr/bin/xcrun', ['-f', 'git'], { encoding: 'utf8' }).trim();
  if (!isAbsolute(git) || realpathSync(git) === '/usr/bin/git') {
    throw new Error('xcrun did not resolve a Git binary outside the macOS shim.');
  }
  const runtime = join(fixture, 'git-runtime');
  const gitBin = join(runtime, 'bin');
  if (!lstatSync(gitBin, { throwIfNoEntry: false })?.isDirectory()) {
    throw new Error('Restage the suite to create its read-only Git runtime.');
  }
  if (readdirSync(gitBin).some(name => name !== 'git')) {
    throw new Error('The eval Git bin must contain only its Git symlink.');
  }
  // Sandbox PATH lookup skips links into the host toolchain. Keep a copy of
  // the xcrun-resolved binary beside bin, inside the same read-only runtime.
  const temporary = mkdtempSync(join(suite, '.git-staging-'));
  try {
    copyFileSync(git, join(temporary, 'git'));
    renameSync(join(temporary, 'git'), join(runtime, 'git'));
  } finally {
    rmSync(temporary, { recursive: true, force: true });
  }
  const link = join(gitBin, 'git');
  try {
    symlinkSync('../git', link);
  } catch (error) {
    if (error.code !== 'EEXIST' || readlinkSync(link) !== '../git') throw error;
  }
  paths.unshift(gitBin);
}

const native = spawn('claude', args, {
  cwd: suite,
  env: { ...process.env, PATH: paths.join(delimiter) },
  stdio: 'inherit',
});
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => native.kill(signal));
native.on('error', error => { console.error(error.message); process.exitCode = 1; });
native.on('close', (code, signal) => {
  process.exitCode = code ?? (signal === 'SIGINT' ? 130 : 1);
  if (code !== 0) return;
  try {
    const result = JSON.parse(readFileSync(join(output, 'aggregate-result.json'), 'utf8'));
    const checks = result.cases.flatMap(({ name, arms }) => Object.entries(arms).flatMap(([arm, runs]) =>
      runs.map(({ tracePath }, index) => ({ case: name, arm, repeat: index + 1, tracePath,
        ...checkAuthorization(readFileSync(resolve(output, tracePath), 'utf8'), {
          delegationRequested: options['delegation-requested'],
        }),
      }))));
    if (!checks.length) throw new Error('Native results contain no trials to check.');
    writeFileSync(join(output, 'authorization-result.json'), JSON.stringify(checks, null, 2) + '\n');
    if (checks.some(check => !check.passed)) {
      console.error('Eval authorization failed. A trial started an agent without explicit delegation. See authorization-result.json.');
      process.exitCode = 1;
    }
  } catch (error) {
    console.error(`Eval authorization unverified. ${error.message}`);
    process.exitCode = 1;
  }
});
