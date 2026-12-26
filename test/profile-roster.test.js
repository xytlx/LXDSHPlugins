import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-profile-roster/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
function manifest(bundles, deps = { a: 'file:PRIVATE', b: 'https://token:PRIVATE@localhost/' }) {
  return JSON.stringify({ dsh: { profile: { bundles } }, dependencies: deps, secret: 'PRIVATE' })
}
test('compares relative order and selected packages without disclosing dependency targets', async () => {
  const [en, zh] = await check(
    { 'a.json': '\ufeff' + manifest(['a', 'b', 'c', 'c']), 'b.json': manifest(['b', 'a', 'd']) },
    'a.json | b.json',
  )
  assert.match(en, /Added · d/)
  assert.match(en, /Removed · c/)
  assert.match(en, /Order changed/)
  assert.match(zh, /重复 · c/)
  assert.match(zh, /未列依赖 · d/)
})
test('only insertions do not count as a reorder and invalid profiles stop', async () => {
  assert.doesNotMatch(
    (await check({ a: manifest(['a', 'b']), b: manifest(['x', 'a', 'b']) }, 'a | b'))[0],
    /Order changed/,
  )
  await assert.rejects(check({ a: '{}' }, 'a'), (e) => !!e.copy)
})
