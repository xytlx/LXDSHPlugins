import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-review-line-map/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
test('line mapping handles gaps, replacement blocks, removed lines and renames', async () => {
  const f =
    'diff --git a/old b/new\nsimilarity index 80%\nrename from old\nrename to new\n--- a/old\n+++ b/new\n@@ -1,2 +1,3 @@\n ok\n+x\n b\n@@ -4,3 +5,2 @@\n-d\n+D\n e\n-f\n'
  const [s, z] = await check({ f }, 'f | old | 1,2,3,4,5,6,7')
  for (const re of [
    /old → new/,
    /L1 → L1/,
    /L2 → L3/,
    /L3 → L4/,
    /L4.*replaced.*L5/,
    /L5 → L6/,
    /L6.*removed/,
    /L7 → L7/,
  ])
    assert.match(s, re)
  assert.match(z, /替换/)
  await assert.rejects(check({ f: f.replace('-4,3', '-4,5') }, 'f | old | 1'))
})
test('zero-length ranges use the insertion boundary after the specified original line', async () => {
  const f = '--- a/a\n+++ b/a\n@@ -2,0 +3,1 @@\n+x\n@@ -3,1 +3,0 @@\n-a'
  const [s] = await check({ f }, 'f | a | 1,2,3,4')
  assert.match(s, /L2 → L2/)
  assert.match(s, /L3.*removed/)
  assert.match(s, /L4 → L4/)
})
