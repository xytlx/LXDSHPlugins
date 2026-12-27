import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-branch-edit-overlap/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
function diff(n, body = '-a\n+b') {
  return '--- a/a\n+++ b/a\n@@ -' + n + ' +' + n + ' @@\n' + body
}
const insert = (n) => '--- a/a\n+++ b/a\n@@ -' + n + ',0 +' + (n + 1) + ' @@\n+x'
test('intersections, disjoint edits and point boundaries are distinct', async () => {
  for (const [a, b, label] of [
    [diff(2), diff(5), 'disjoint'],
    [diff(2), diff(2), 'overlap'],
    [diff(2), insert(2), 'boundary'],
    [diff(2), insert(1), 'boundary'],
    [insert(2), insert(2), 'same insertion'],
  ]) {
    const [s, z] = await check({ a, b }, 'a | b')
    assert.ok(s.includes(label), s)
    assert.match(z, /同文件|交集|重叠|边界|插入/)
  }
  await assert.rejects(check({ a: diff(1), b: 'oops' }, 'a | b'))
})
