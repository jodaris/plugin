import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const schema = JSON.parse(readFileSync(new URL('../skills/jodaris-security/references/audit-report.schema.json', import.meta.url), 'utf8'));
const keywords = new Set(['$schema', 'title', 'description', 'type', 'properties', 'required', 'additionalProperties', 'items', 'enum', 'const']);
const supportedTypes = new Set(['array', 'boolean', 'integer', 'null', 'object', 'string']);

function checkShape(node, path) {
  assert(node && typeof node === 'object' && !Array.isArray(node), `${path} must be a schema object`);
  for (const key of Object.keys(node)) assert(keywords.has(key), `${path} has unsupported keyword ${key}`);
  const types = [].concat(node.type);
  assert(types.length && types.every(type => supportedTypes.has(type)), `${path} has unsupported types`);
  assert.equal(new Set(types).size, types.length, `${path} repeats a type`);
  if (types.includes('object')) {
    assert.equal(node.additionalProperties, false, `${path} must be closed`);
    assert.deepEqual([...node.required].sort(), Object.keys(node.properties).sort(), `${path} must require exactly its declared fields`);
    for (const [name, child] of Object.entries(node.properties)) checkShape(child, `${path}.${name}`);
  } else {
    for (const key of ['additionalProperties', 'properties', 'required']) assert(!Object.hasOwn(node, key), `${path} has a non-object keyword ${key}`);
  }
  if (types.includes('array')) checkShape(node.items, `${path}[]`);
  else assert(!Object.hasOwn(node, 'items'), `${path} has items without an array type`);
  if ('enum' in node) {
    assert(Array.isArray(node.enum) && node.enum.length, `${path} has an invalid enum`);
    assert.equal(new Set(node.enum.map(value => JSON.stringify(value))).size, node.enum.length, `${path} repeats an enum value`);
  }
}

test('audit report schema stays within the strict-output subset used by the validator', () => {
  assert.match(schema.$schema, /^https:\/\/json-schema\.org\/draft\/2020-12\/schema$/);
  assert.equal(schema.type, 'object');
  checkShape(schema, 'report');
});
