// Generates host manifests and THIRD_PARTY_NOTICES.md from one definition.
// node scripts/build.mjs          write
// node scripts/build.mjs --check  fail when generated files are out of date
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = p => JSON.parse(readFileSync(join(root, p), 'utf8'));
const { category, displayName, icon, longDescription, ...base } = read('packaging/plugin.meta.json');
const j = o => JSON.stringify(o, null, 2) + '\n';
const codexInterface = { displayName, shortDescription: base.description, longDescription, developerName: base.author.name, category, capabilities: [], logo: icon, composerIcon: icon };
const src = read('sources/sources.json');
const by = c => src.entries.filter(e => e.category === c);
const bundled = by('bundled');
const notices = `# Third-party notices

Generated from sources/sources.json. Do not edit by hand.

${bundled.length ? `## Bundled material\n\n${bundled.map(e => `- ${e.id}: ${e.url} at ${e.commit} (${e.license.spdx})`).join('\n')}` : 'This release bundles no third-party code, text or data.'}

## Credited influences

JODARIS text is independently written. These projects informed it; naming them implies no endorsement.

${by('adapted').map(e => `- [${e.id}](${e.url}) (${e.license.spdx}${e.license.file ? '' : ', declared without a licence file at the reviewed commit'})`).join('\n')}
`;
const out = {
  'plugin.json': j({ $schema: 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json', ...base, extensions: { 'com.openai': { interface: codexInterface } } }),
  '.claude-plugin/plugin.json': j({ ...base, displayName, icon }),
  '.claude-plugin/marketplace.json': j({ name: 'jodaris', owner: base.author, description: base.description, plugins: [{ name: base.name, source: './', description: base.description, category }] }),
  '.agents/plugins/marketplace.json': j({ name: 'jodaris', interface: { displayName }, plugins: [{ name: base.name, source: { source: 'local', path: './' }, policy: { installation: 'AVAILABLE', authentication: 'ON_INSTALL' }, category }] }),
  'THIRD_PARTY_NOTICES.md': notices,
};
let stale = 0;
for (const [p, text] of Object.entries(out)) {
  const f = join(root, p);
  if (process.argv.includes('--check')) {
    if (!existsSync(f) || readFileSync(f, 'utf8') !== text) { console.error('out of date: ' + p); stale = 1; }
  } else { mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, text); console.log('wrote ' + p); }
}
process.exit(stale);
