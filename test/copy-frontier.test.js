import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-copy-frontier/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
const compare = (a, b) => check({ a, b }, 'a | b')
test('reports exact match, normalized endings, divergent text and first uncopied original byte including BOM', async () => {
  assert.match((await compare('same', 'same'))[0], /Exact match/)
  assert.match((await compare('one\r\ntwo', 'one\ntwo'))[0], /Line endings only/)
  assert.match((await compare('one', 'ones'))[0], /Extra text/)
  assert.match((await compare('x😀', 'x😃'))[0], /Diverged.*L1.*C2/)
  const [en, zh] = await compare('\uFEFF中\r\n😀x', '中\n😀')
  assert.match(en, /Original byte offset 12/)
  assert.match(zh, /前缀截断.*L2.*C2/)
})
test('5000 lines followed by a continuation keep zero-based byte and one-based line coordinates', async () => {
  const a = 'abc\r\n'.repeat(5000) + 'PRIVATE'
  const [en] = await compare(a, 'abc\n'.repeat(5000))
  assert.match(en, /L5001.*C1/)
  assert.match(en, /offset 25000/)
  assert.match((await compare('😀x', ''))[0], /offset 0/)
  await assert.rejects(compare(Buffer.from([0xff]), ''), (e) => !!e.copy)
  await assert.rejects(compare('a\u0000b', ''), (e) => !!e.copy)
})
test('BOM-only differences, bare CR, and a multi-byte continuation have distinct positions', async () => {
  assert.match((await compare('\uFEFFa', 'a'))[0], /BOM only/)
  assert.match((await compare('🌍\r語', '🌍\n'))[0], /offset 5/)
  assert.match((await compare('a\r\nb', 'a\rb'))[0], /Line endings only/)
})
