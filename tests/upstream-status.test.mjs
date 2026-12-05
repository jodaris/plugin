import assert from 'node:assert/strict';
import test from 'node:test';
import { upstreamStatus } from '../scripts/upstream-status.mjs';

const checked = 'a'.repeat(40);
const head = 'b'.repeat(40);
const oldTree = 'c'.repeat(40);
const newTree = 'd'.repeat(40);
const watched = {
  id: 'design',
  url: 'https://github.com/example/design',
  watch: {
    checked: { commit: checked, date: '2026-11-30' },
    paths: ['LICENSE', 'skills/guide.md', 'examples/one.md', 'examples/two.md', 'scripts/tool.mjs'],
  },
};
const now = Date.parse('2026-12-05T12:34:56Z');
const base = '/repos/example/design';
const branchPath = `${base}/commits/heads%2Frelease%2Fnext`;
const headCommit = { sha: head, commit: { tree: { sha: newTree } } };
const trees = [
  `${base}/git/trees/${oldTree}?recursive=1`,
  `${base}/git/trees/${newTree}?recursive=1`,
];
const file = (path, digit, mode = '100644') => ({ path, sha: digit.repeat(40), mode });
const tree = (...files) => ({ truncated: false, tree: files });

function stub(overrides, token) {
  const responses = {
    [base]: { default_branch: 'release/next' },
    [branchPath]: headCommit,
    [`${base}/git/commits/${checked}`]: { tree: { sha: oldTree } },
    [trees[0]]: tree(file('LICENSE', '9'), file('README.md', '0')),
    [trees[1]]: tree(file('LICENSE', '9'), file('README.md', '1')),
    ...overrides,
  };
  const requests = [];
  const fetcher = async (url, options) => {
    const parsed = new URL(url);
    const route = parsed.pathname + parsed.search;
    requests.push(route);
    assert.equal(parsed.origin, 'https://api.github.com');
    assert.equal(options.method, 'GET');
    assert.equal(options.redirect, 'error');
    assert.equal(options.headers.Authorization, token ? `Bearer ${token}` : undefined);
    assert.ok(Object.hasOwn(responses, route), `unexpected route ${route}`);
    const response = responses[route];
    return typeof response === 'number'
      ? new Response(null, { status: response })
      : Response.json(response);
  };
  return { fetcher, requests };
}

test('unchanged head uses only metadata and the default branch commit', async () => {
  const token = 'stub-token';
  const { fetcher, requests } = stub({ [branchPath]: { sha: checked } }, token);
  const result = await upstreamStatus([watched, { id: 'unwatched' }], { fetcher, now, token });
  assert.deepEqual(requests, [base, branchPath]);
  assert.deepEqual(result.errors, []);
  assert.equal(result.exitCode, 0);
  assert.equal(result.table.split('\n')[2], `| design | ${checked} | ${checked} | None | 5 |`);
  assert.equal(result.table.split('\n').length, 3);
});

test('changes outside the watch list leave the status clear', async () => {
  const { fetcher } = stub();
  const result = await upstreamStatus([watched], { fetcher, now });
  assert.deepEqual(result.errors, []);
  assert.equal(result.exitCode, 0);
  assert.equal(result.table.split('\n')[2], `| design | ${checked} | ${head} | None | 5 |`);
});

test('reports modifications, additions, removals and mode changes in watch order', async () => {
  const { fetcher } = stub({
    [trees[0]]: tree(file('LICENSE', '9'), file('skills/guide.md', '1'), file('examples/one.md', '2'), file('scripts/tool.mjs', '4')),
    [trees[1]]: tree(file('LICENSE', '9'), file('skills/guide.md', '2'), file('examples/two.md', '3'), file('scripts/tool.mjs', '4', '100755')),
  });
  const result = await upstreamStatus([watched], { fetcher, now });
  assert.deepEqual(result.errors, []);
  assert.equal(result.exitCode, 1);
  assert.equal(result.table.split('\n')[2], `| design | ${checked} | ${head} | skills/guide.md<br>examples/one.md<br>examples/two.md<br>scripts/tool.mjs | 5 |`);
});

test('an API failure is distinct from a clear report and does not skip other sources', async () => {
  const failedRepo = '/repos/example/unavailable';
  const { fetcher } = stub({ [failedRepo]: 403 });
  const unavailable = { ...watched, id: 'unavailable', url: 'https://github.com/example/unavailable' };
  const result = await upstreamStatus([unavailable, watched], { fetcher, now });
  assert.deepEqual(result.errors, ['unavailable: GitHub HTTP 403 for repository metadata']);
  assert.equal(result.exitCode, 2);
  assert.equal(result.table.split('\n')[2], `| unavailable | ${checked} | — | Check failed | 5 |`);
  assert.equal(result.table.split('\n')[3], `| design | ${checked} | ${head} | None | 5 |`);
});

test('a truncated tree cannot produce a clear report', async () => {
  const { fetcher } = stub({ [trees[0]]: { truncated: true, tree: [] } });
  const result = await upstreamStatus([watched], { fetcher, now });
  assert.equal(result.exitCode, 2);
  assert.deepEqual(result.errors, ['design: GitHub did not return a complete tree']);
});
