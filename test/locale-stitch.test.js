import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-locale-stitch/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
test('uses escaped JSON pointers, compares array types, blank values and repeated interpolation counts', async () => {
  const a = {
    'a.b': { 'x/y': 'PRIVATE {one} {one}' },
    a: { b: '{x} {y}' },
    arr: ['ok', true],
    extra: 'yes',
    empty: 'hi',
  }
  const b = {
    'a.b': { 'x/y': '{one}' },
    a: { b: '{y} {x}' },
    arr: ['好', 'true'],
    empty: ' ',
    other: 'only',
  }
  const [en, zh] = await check({ a: JSON.stringify(a), b: JSON.stringify(b) }, 'a | b')
  assert.match(en, /Placeholders · \/a.b\/x~1y/)
  assert.match(en, /Type · \/arr\/1/)
  assert.match(zh, /缺键 · \/extra/)
  assert.match(en, /Blank · \/empty/)
  assert.doesNotMatch(en, /Placeholders · \/a\/b/)
})
test('named placeholders can move but positional formats and number of copies matter', async () => {
  const [en] = await check(
    {
      a: '{"x":"{{name}} %s %s","y":"{name} {count}","z":"%s %d"}',
      b: '{"x":"{{name}} %s","y":"{count} {name}","z":"%d %s"}',
    },
    'a | b',
  )
  assert.match(en, /Placeholders · \/x/)
  assert.match(en, /Placeholders · \/z/)
  assert.doesNotMatch(en, /Placeholders · \/y/)
  await assert.rejects(check({ a: '[]', b: 'x' }, 'a | b'), (e) => !!e.copy)
})
test('prototype names are ordinary keys, numbered printf formats can be reordered and deeply nested input is refused', async () => {
  const [en] = await check(
    { a: '{"__proto__":"ok","other":"%1$s %2$d"}', b: '{"other":"%2$d %1$s"}' },
    'a | b',
  )
  assert.match(en, /Missing key · \/__proto__/)
  assert.doesNotMatch(en, /Placeholders · \/other/)
  const deep = '['.repeat(70) + '1' + ']'.repeat(70)
  await assert.rejects(check({ a: deep, b: deep }, 'a | b'), (e) => !!e.copy)
})
