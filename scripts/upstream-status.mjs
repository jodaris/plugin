// Read-only status report for the pinned upstream watch lists.
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const fullSha = /^[0-9a-f]{40}$/;
const dayMilliseconds = 86_400_000;

async function treeEntries(get, treeSha) {
  const tree = await get(`/git/trees/${treeSha}?recursive=1`);
  if (tree.truncated !== false || !Array.isArray(tree.tree)) {
    throw new Error('GitHub did not return a complete tree');
  }
  return new Map(tree.tree.map(({ path, mode, sha }) => [path, `${mode}:${sha}`]));
}

export async function upstreamStatus(entries, { fetcher = fetch, token, now = Date.now() } = {}) {
  const rows = ['| Source | Checked commit | Upstream head | Changed watched paths | Days since check |',
    '| --- | --- | --- | --- | ---: |'];
  const errors = [];
  let changed = false;
  const headers = { Accept: 'application/vnd.github+json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const cell = value => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/\|/g, '&#124;').replace(/\r?\n/g, ' ');

  for (const entry of entries.filter(entry => entry.watch)) {
    const { paths, checked } = entry.watch;
    const age = Math.floor(now / dayMilliseconds) - Date.parse(checked.date) / dayMilliseconds;
    let head = '—';
    let result = 'None';
    try {
      const repository = entry.url.match(/^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\/?$/)?.[1];
      if (!repository || repository.split('/').some(part => part === '.' || part === '..')) {
        throw new Error('Expected a GitHub repository URL');
      }
      const get = async path => {
        const response = await fetcher(`https://api.github.com/repos/${repository}${path}`, {
          method: 'GET', headers, redirect: 'error', signal: AbortSignal.timeout(15_000),
        });
        if (!response.ok) throw new Error(`GitHub HTTP ${response.status} for ${path || 'repository metadata'}`);
        return response.json();
      };

      const { default_branch: branch } = await get('');
      if (typeof branch !== 'string' || !branch) throw new Error('GitHub did not report a default branch');
      const latest = await get(`/commits/${encodeURIComponent(`heads/${branch}`)}`);
      if (!fullSha.test(latest.sha)) throw new Error('GitHub did not return a head SHA');
      head = latest.sha;
      if (head !== checked.commit) {
        const previous = await get(`/git/commits/${checked.commit}`);
        const previousTree = previous.tree?.sha;
        const latestTree = latest.commit?.tree?.sha;
        if (!fullSha.test(previousTree) || !fullSha.test(latestTree)) throw new Error('GitHub did not return both tree SHAs');
        if (previousTree !== latestTree) {
          const [before, after] = await Promise.all([treeEntries(get, previousTree), treeEntries(get, latestTree)]);
          const differences = paths.filter(path => before.get(path) !== after.get(path));
          if (differences.length) {
            result = differences.map(cell).join('<br>');
            changed = true;
          }
        }
      }
    } catch (error) {
      result = 'Check failed';
      errors.push(`${entry.id}: ${error.message}`);
    }
    rows.push(`| ${cell(entry.id)} | ${checked.commit} | ${head} | ${result} | ${age} |`);
  }

  return { table: rows.join('\n'), errors, exitCode: errors.length ? 2 : Number(changed) };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { entries } = JSON.parse(readFileSync(new URL('../sources/sources.json', import.meta.url), 'utf8'));
  const { table, errors, exitCode } = await upstreamStatus(entries, { token: process.env.GITHUB_TOKEN });
  console.log(table);
  errors.forEach(error => console.error(error));
  process.exitCode = exitCode;
}
