import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-footnote-sequence-map/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
test('repeated references share a number, definitions reorder and code is untouched', async () => {
  const f =
    'A[^red] [^b] [^red] \x60[^keep]\x60\n~~~\n[^keep]\n~~~\n\n[^b]: B\n[^red]: A\n[^u]: unused'
  const [s, z] = await check({ f }, 'f')
  assert.match(s, /A\[\^1\] \[\^2\] \[\^1\] \x60\[\^keep\]\x60/)
  assert.match(s, /\[\^1\]: A\n\[\^2\]: B\n\[\^3\]: unused$/)
  assert.match(z, /未引用 1/)
})
test('unresolved and ambiguous references never offer a partial rewrite', async () => {
  for (const f of ['a[^x]', 'a[^x]\n[^x]: A\n[^X]: B', 'a[^x]\n[^x]: A\n    continued']) {
    const [s] = await check({ f }, 'f')
    assert.match(s, /blocked/i)
    assert.doesNotMatch(s, /Copyable data/)
  }
})
