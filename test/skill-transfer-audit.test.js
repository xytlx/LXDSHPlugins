import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-skill-transfer-audit/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
test('the migration review compares effective flags, local resources and headings without following links', async () => {
  const old =
    '---\nname: old\nuser-invocable: true\n---\n## Verify\n[tool](code/run.py) [site](https://example.org)\n~~~\n[not](PRIVATE)\n~~~'
  const next =
    '---\nname: new\ndisable-model-invocation: true\nuser-invocable: false\n---\n## Intro'
  const [s, z, files] = await check({ a: old, b: next }, 'a | b')
  assert.deepEqual(files.reads, ['a', 'b'])
  for (const text of [
    'old → new',
    'user-invocable',
    'disable-model-invocation',
    'Verify',
    'code/run.py',
  ])
    assert.ok(s.includes(text), s)
  assert.doesNotMatch(s, /example\.org/)
  assert.match(z, /资源/)
  await assert.rejects(check({ a: old, b: '---\nname: x' }, 'a | b'))
})
