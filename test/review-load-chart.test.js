import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-review-load-chart/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
test('patch volume excludes headers, rename-only and binary content', async () => {
  const f =
    'diff --git a/src/a b/src/a\n--- a/src/a\n+++ b/src/a\n@@ -1 +1,2 @@\n-x\n+y\n+z\ndiff --git a/docs/b b/docs/b\n--- a/docs/b\n+++ b/docs/b\n@@ -0,0 +1 @@\n+t\ndiff --git a/logo b/logo\nBinary files a/logo and b/logo differ\ndiff --git a/old b/new\nrename from old\nrename to new'
  const [s, z] = await check({ f }, 'f')
  assert.match(s, /\+3.*−1.*1 binary.*1 rename/)
  assert.match(s, /src.*3 .*75%/)
  assert.match(z, /目录/)
  await assert.rejects(check({ f: '--- a/a\n+++ b/a\n@@ -1 +1 @@\n-x' }, 'f'))
})
