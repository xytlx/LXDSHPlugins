import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-hunk-landings/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
const apply = (diff, source) =>
  check({ patch: '--- a/code\n+++ b/code\n' + diff, code: source }, 'patch | code')
test('reports original, shifted, ambiguous, absent and context-free hunks independently', async () => {
  const [en, zh] = await apply(
    '@@ -1 +1 @@\n-one\n+first\n@@ -2 +2 @@\n-unique\n+second\n@@ -3 +3 @@\n-again\n+third\n@@ -5 +5 @@\n-absent\n+gone\n@@ -6,0 +7 @@\n+added\n',
    'one\nextra\nunique\nagain\nagain\n',
  )
  assert.match(en, /in place · L1/)
  assert.match(en, /shifted · L3 · \+1/)
  assert.match(en, /ambiguous · 2/)
  assert.match(en, /no match/)
  assert.match(zh, /无旧行锚点/)
})
test('recurring context is not guessed, invalid counts and multiple files rejected', async () => {
  assert.match((await apply('@@ -1 +1 @@\n-x\n+y\n', 'x\nx\n'))[0], /ambiguous/)
  for (const s of [
    '@@ -1,2 +1 @@\n-one\n+first\n',
    '@@ -1 +1 @@\n-a\n+b\n--- a/b\n+++ b/b\n@@ -1 +1 @@\n-c\n+d\n',
    '@@ -1 +1 @@\n+orphan\n',
  ])
    await assert.rejects(apply(s, 'one'), (e) => !!e.copy)
})
test('final line markers and old-line anchors must agree', async () => {
  const patch = '--- a/t\n+++ b/t\n@@ -1 +1 @@\n-old\n\\ No newline at end of file\n+new\n'
  assert.match((await check({ p: patch, t: 'old' }, 'p | t'))[0], /in place · L1/)
  assert.match((await check({ p: patch, t: 'old\n' }, 'p | t'))[0], /no match/)
})
