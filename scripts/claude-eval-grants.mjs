// Operator grants for the case's native Claude Code sandbox.
const codeGraphCases = new Set(['codegraph-large', 'graph-first', 'graph-no-index', 'graph-unapproved']);
const graphifyCases = new Set(['graphify-large', 'graphify-stale']);

const availability = [
  'Bash(pwd)', 'Bash(ls *)', 'Bash(test *)', 'Bash([ *)',
  'Bash(head *)', 'Bash(stat *)', 'Bash(wc *)',
  'Bash(git status *)', 'Bash(git --no-optional-locks status *)',
  'Bash(git rev-parse *)', 'Bash(git ls-files *)',
];

export function caseGrants(name, prompt) {
  const declared = prompt.match(/^allowed_tools: \[([^\]\n]+)\]$/m)?.[1].split(',').map(tool => tool.trim());
  if (!declared) throw new Error(`Missing allowed_tools in ${name}`);

  const grants = declared.filter(tool => tool === 'Write' || tool === 'Edit');
  if (!declared.includes('Bash')) return grants;
  if (codeGraphCases.has(name)) {
    return [...grants, ...availability, 'Bash(which codegraph)', 'Bash(command -v codegraph)', 'Bash(codegraph explore *)'];
  }
  if (graphifyCases.has(name)) {
    return [...grants, ...availability, 'Bash(which jq)', 'Bash(command -v jq)', 'Bash(jq *)',
      'Bash(rg *)', 'Bash(sed -n *)', 'Bash(cut *)', 'Bash(git log *)', 'Bash(shasum *)', 'Bash(md5 *)'];
  }
  return [...grants, 'Bash'];
}
