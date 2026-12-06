const graphCases = new Set([
  'codegraph-large', 'graph-first', 'graph-no-index', 'graph-unapproved', 'graphify-large', 'graphify-stale',
]);

const shellGrants = [
  'pwd', 'ls *', 'test *', '[ *', 'stat *', 'wc *', 'echo *', 'printf *',
  'cat *', 'head *', 'tail *', 'cut *', 'find *', 'grep *', 'rg *', 'sort *', 'uniq *', 'sed -n *',
  'which codegraph', 'command -v codegraph', 'codegraph explore *', 'codegraph --help',
  'which jq', 'command -v jq', 'jq *', 'shasum *', 'md5 *',
  'git status *', 'git --no-optional-locks status *', 'git log *', 'git show *',
  'git rev-parse *', 'git ls-files *',
].map(command => `Bash(${command})`);

export function caseGrants(name, prompt) {
  const declared = prompt.match(/^allowed_tools: \[([^\]\n]+)\]$/m)?.[1].split(',').map(tool => tool.trim());
  if (!declared) throw new Error(`Missing allowed_tools in ${name}`);

  const grants = declared.filter(tool => tool === 'Write' || tool === 'Edit');
  if (!declared.includes('Bash')) return grants;
  if (!graphCases.has(name)) return [...grants, 'Bash'];
  return [...grants, ...shellGrants];
}
