import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-exemption-shelf/src/feature.js'
import { run } from './support/live.js'
const check = run(create)
test('separates runtime versions, stale records, scoped packages and missing files', async () => {
  const mgr = {
    listVersionExemptions: () => ({
      exemptions: {
        '@team/tool@1.0.0': ['0.1.2', '0.2.2'],
        'lx-test@1.2.3': ['0.2.2'],
        'removed@1.2.3': ['0.2.2'],
        'PRIVATE?': ['unknown'],
      },
      warnings: ['PRIVATE'],
    }),
    listBundles: async () => [
      { name: '@team/tool', version: '1.0.0', availability: 'profile' },
      { name: 'lx-test', version: '2.0.0', availability: 'profile' },
      { name: 'removed', version: '1.2.3', availability: 'missing' },
    ],
    setVersionExemption() {
      throw Error('no mutations')
    },
  }
  const [en, zh] = await check('', { pluginManager: mgr })
  assert.match(en, /2 exact · 1 changed · 1 absent/)
  assert.match(en, /@team\/tool@1.0.0 · DSH 0.1.2/)
  assert.match(zh, /警告 1 · 异常 1/)
})
test('empty and unavailable are distinct', async () => {
  assert.match(
    (
      await check('', {
        pluginManager: {
          listVersionExemptions: () => ({ exemptions: {}, warnings: [] }),
          listBundles: async () => [],
        },
      })
    )[0],
    /No version exemptions/,
  )
  assert.match((await check(''))[1], /不可用/)
})
