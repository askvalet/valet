// Every service() in the catalog, against the sample answer it carries: see src/server/service-check.ts for what's checked.
// Contributors can run the same check on a plugin: node dist/server.js check-integration <file>.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { registry } from '../src/integrations/index.ts';
import { readFileSync } from 'node:fs';
import { doc } from '../scripts/services-doc.ts';
import { services } from '../src/integrations/services/index.ts';
import { checkService, fakeContext, sampleConfig } from '../src/server/service-check.ts';
import { setHouse } from '../src/server/core.ts';
setHouse({ locale: 'en-US' });   // what the server writes follows a language; these read like a US one wherever they run

for (const s of services) test(`service ${s.def.name}`, async () => assert.deepEqual(await checkService(s), []));

test('services: no two share a type, and none replaces a built-in by accident', () => {
  const types = services.map(s => s.type);
  assert.deepEqual(types.filter((t, i) => types.indexOf(t) !== i), []);
  for (const s of services) assert.equal(registry[s.type], s);
});

test('docs: the supported list is current (npm run docs:services)', () => assert.equal(readFileSync('docs/services.md', 'utf8'), doc()));

test('jellystat: a 1.x server still reads, and neither version answering is an error (issue #70)', async () => {
  const s = services.find(x => x.type === 'jellystat')!, cfg = s.config.parse(sampleConfig(s.def));
  const v1 = { ...s.def, sample: { v1: { Audio: 1240, Movie: 38, Series: 212, Other: 4 } } };
  const card: any = await s.create(cfg, fakeContext(v1)).widgets.status.fetch();
  assert.deepEqual(card.items.map((i: any) => i.value), ['38', '212', '1,240', '4']);
  await assert.rejects(s.create(cfg, fakeContext(s.def, 404)).widgets.status.fetch(), /1\.x.*2\.x/);
});
