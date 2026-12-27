import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-branch-retention/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
test('branch retention distinguishes worktrees, divergence and missing upstreams without printing paths', async () => {
  const f =
    '*\tmain\torigin/main\t\tPRIVATE\n \tbusy\torigin/busy\t\tPRIVATE\n \tx\torigin/x\tahead 2, behind 1\t\n \ty\torigin/y\tgone\t\n \tz\torigin/z\tother\t\n \ts\torigin/s\t\t\n'
  const [s, z] = await check({ f }, 'f')
  for (const re of [
    /main.*current/,
    /busy.*worktree/,
    /x.*ahead 2.*behind 1/,
    /y.*gone/,
    /z.*unknown/,
    /s.*synced/,
  ])
    assert.match(s, re)
  assert.match(z, /同步/)
  await assert.rejects(check({ f: 'not a branch listing' }, 'f'))
})
