import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-image-aliases/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
test('resolves full, collapsed and shortcut local image references and respects code boundaries', async () => {
  const src =
    '![Panel][ fig A ]\n![b][]\n![c]\n![old](old.png)\n~~~\n![PRIVATE][b]\n~~~\n' +
    String.fromCharCode(96) +
    '![PRIVATE][b]' +
    String.fromCharCode(96) +
    '\n[Fig  a]: <figs/one two.png> "Title"\n[B]: b.png\n[c]: c.png\n'
  const [en, zh, reads] = await check({ 'doc.md': src }, 'doc.md')
  assert.match(en, /3 conversions/)
  assert.ok(en.includes('![Panel](<figs/one two.png> "Title")'))
  assert.ok(zh.includes('![b](b.png)') && en.includes('![c](c.png)'))
  assert.doesNotMatch(en, /old.png/)
  assert.deepEqual(reads.reads, ['doc.md'])
})
test('unresolved, conflicting, external and traversal references do not produce substitutions', async () => {
  const src =
    '![one][miss]\n![two][conflict]\n![three][remote]\n![four][out]\n[conflict]: a.png\n[Conflict]: b.png\n[remote]: https://PRIVATE/\n[out]: ../PRIVATE.png\n'
  const [en, zh] = await check({ 'doc.md': src }, 'doc.md')
  assert.match(en, /0 conversions/)
  assert.match(zh, /未定义/)
  assert.match(en, /Conflicting/)
  assert.match(en, /Skipped/)
  assert.doesNotMatch(en, /!\[/)
})
test('percent-encoded path escapes and escaped image markers are left alone', async () => {
  const [en] = await check(
    { 'p.md': '\\![PRIVATE][i]\n![ok][t]\n[t]: %2E%2E/private.png\n[i]: valid.png' },
    'p.md',
  )
  assert.match(en, /0 conversions/)
  assert.doesNotMatch(en, /valid.png/)
})
