import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-patch-mode-audit/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
test('mode, binary, link, gitlink and pure renames do not require textual edits', async () => {
  const f = [
    'diff --git a/a b/a',
    'old mode 100644',
    'new mode 100755',
    'diff --git a/b b/b',
    'new file mode 120000',
    'diff --git a/c b/c',
    'index 1234..5678 160000',
    'diff --git a/x b/y',
    'similarity index 100%',
    'rename from x',
    'rename to y',
    'diff --git a/p b/p',
    'Binary files a/p and b/p differ',
  ].join('\n')
  const [s, z] = await check({ f }, 'f')
  for (const key of ['executable', 'symlink', 'submodule', 'x → y', 'binary'])
    assert.ok(s.includes(key), s)
  assert.match(z, /子模块/)
  await assert.rejects(check({ f: 'no diff' }, 'f'))
})
test('patch body text cannot masquerade as a metadata header', async () => {
  const [s] = await check({ f: '--- a/a\n+++ b/a\n@@ -0,0 +1 @@\n+new mode 100755' }, 'f')
  assert.match(s, /0 metadata/)
})
