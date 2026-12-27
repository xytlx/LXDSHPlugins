import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-json-field-shifts/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
test('nested arrays and nulls are counted per record and raw values remain hidden', async () => {
  const old = [{ a: [{ q: 1 }, { q: 2 }], gone: 'PRIVATE' }, { a: [{ q: 3 }] }],
    next = [{ a: [{ q: 'PRIVATE' }] }, { a: [{ q: null }], rare: true }]
  const [s, z] = await check(
    { a: JSON.stringify(old), b: next.map((v) => JSON.stringify(v)).join('\n') },
    'a | b',
  )
  assert.match(s, /\/a\/\*\/q.*2\/2.*number.*2\/2.*null.*string/)
  assert.match(s, /\/rare.*1\/2/)
  assert.match(s, /\/gone.*0\/2/)
  assert.match(z, /字段/)
  await assert.rejects(check({ a: '[null]', b: '{}' }, 'a | b'))
})
