import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-patch-recross/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
const patch = (path, n, after) =>
  'diff --git a/' +
  path +
  ' b/' +
  path +
  '\n--- a/' +
  path +
  '\n+++ b/' +
  path +
  '\n@@ -' +
  n +
  ' +' +
  n +
  ' @@\n-PRIVATE\n+' +
  after +
  '\n'
test('separates movement, content changes, removals, additions and identical patches', async () => {
  const a = patch('a', 1, 'x') + patch('b', 3, 'y') + patch('old', 4, 'r') + patch('stable', 1, 'x')
  const b = patch('a', 8, 'x') + patch('b', 3, 'z') + patch('new', 6, 'n') + patch('stable', 1, 'x')
  const [en, zh] = await check({ a, b }, 'a | b')
  for (const s of [
    'Moved · a',
    'Changed · b',
    'Withdrawn · old',
    'Added · new',
    'Unchanged · stable',
  ])
    assert.ok(en.includes(s), s)
  assert.match(zh, /仅位置变化/)
})
test('binary or metadata-only patches are not equal text, broken hunk counts fail', async () => {
  const binary = 'diff --git a/img b/img\nBinary files a/img and b/img differ\n'
  assert.match((await check({ a: binary, b: binary }, 'a | b'))[0], /Not comparable/)
  await assert.rejects(
    check({ a: patch('test', 1, 'a').replace('@@ -1', '@@ -1,4'), b: binary }, 'a | b'),
    (e) => !!e.copy,
  )
})
test('context width alone is not movement', async () => {
  const a = patch('a', 3, 'x'),
    b = a.replace('-3 +3 @@\n', '-2,2 +2,2 @@\n context\n')
  assert.match((await check({ a, b }, 'a | b'))[0], /Unchanged · a/)
})
