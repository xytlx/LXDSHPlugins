import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-conflict-seams/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
test('finds diff3 baseline and both sides including custom marker widths and empty sides', async () => {
  const [en, zh] = await check(
    {
      m: 'top\n<<<<<<< HEAD\nPRIVATE\n||||||| base\nPRIVATE\n=======\nPRIVATE\n>>>>>>> other\n<<<<<<<<<< ours\n==========\nvalue\n>>>>>>>>>> next\n',
    },
    'm',
  )
  assert.match(en, /2 complete · 0 malformed/)
  assert.match(en, /ours L3 · base L5 · theirs L7/)
  assert.match(zh, /本侧为空/)
})
test('width mismatch and unfinished blocks are not reported as resolved', async () => {
  const [en] = await check(
    { m: '<<<<<<< HEAD\na\n========\nb\n>>>>>>> next\n<<<<<<< last\nc\n' },
    'm',
  )
  assert.match(en, /width mismatch/)
  assert.match(en, /unclosed/)
  assert.match((await check({ m: 'a < b\n===\n' }, 'm'))[0], /No conflict/)
})
