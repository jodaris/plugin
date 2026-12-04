// An optional path identifies an installed copy of the security skill.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
export const digestFileList = files => sha256(JSON.stringify(files));

function filesUnder(dir, prefix = '') {
  return readdirSync(dir, { withFileTypes: true }).filter(entry => !entry.name.startsWith('.')).flatMap(entry => {
    const file = join(dir, entry.name);
    const path = prefix + entry.name;
    if (entry.isDirectory()) return filesUnder(file, path + '/');
    if (!entry.isFile()) throw new Error(`Expected a regular file at ${path}`);
    const bytes = readFileSync(file);
    return [{ path, sha256: sha256(bytes), bytes: bytes.length }];
  });
}

export function skillDigest(dir) {
  const files = filesUnder(dir).sort((a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0);
  if (!files.some(file => file.path === 'SKILL.md')) throw new Error('Expected SKILL.md at the skill root');
  return 'sha256:' + digestFileList(files);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const here = dirname(fileURLToPath(import.meta.url));
  const folder = process.argv[2] ?? join(here, '../skills/jodaris-security');
  try {
    if (process.argv.length > 3) throw new Error('Expected at most one skill directory');
    console.log(skillDigest(resolve(folder)));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
