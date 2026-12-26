import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-bundle-ruler/src/feature.js'
import { run, text, io } from '../tooling/fixture-files.js'

test('a deliberate baseline catches unrelated downgrade, toggle, additions and removals after restart', async () => {
  let rows = [
    { name: 'test-b', version: '1.10.0', enabled: true },
    { name: 'old', version: '0.1.0', enabled: false },
  ]
  let data
  const env = {
    ctx: { pluginManager: { listBundles: async () => rows } },
    storage: {
      read: () => data,
      write: async (v) => {
        data = structuredClone(v)
        return true
      },
    },
  }
  await create(env)({ op: 'save' })
  rows = [
    { name: 'test-b', version: '1.9.0', enabled: false },
    { name: 'another', version: '2.0.0', enabled: true },
  ]
  const key = JSON.stringify(data)
  const current = create(env)
  const out = text(await current({ op: 'check' }))
  assert.match(out, /downgrade.*test-b/i)
  assert.match(out, /disabled.*test-b/i)
  assert.match(out, /added.*another/i)
  assert.match(out, /removed.*old/i)
  assert.equal(JSON.stringify(data), key)
  await current({ op: 'clear' })
  assert.match(text(await current({ op: 'check' })), /baseline/i)
})
test('prerelease changes and absence of permission to read inventory', async () => {
  let version = '1.0.0-rc.10',
    saved
  const runner = create({
    ctx: {
      pluginManager: {
        listBundles: async () => [{ name: 'demo', version, enabled: true, config: 'private-secret' }],
      },
    },
    storage: {
      read: () => saved,
      write: async (x) => {
        saved = x
        return true
      },
    },
  })
  await runner({ op: 'save' })
  version = '1.0.0-rc.2'
  assert.match(text(await runner({ op: 'check' })), /downgrade/i)
  assert.doesNotMatch(JSON.stringify(saved), /private-secret/)
  await assert.rejects(create({ ctx: {} })({ op: 'check' }))
})

test('keep declared bundles with unreadable files, exclude uninstalled catalog entries', async () => {
  let saved
  const run = create({
    ctx: {
      pluginManager: {
        listBundles: async () => [
          { name: 'missing', enabled: false, installed: true, availability: 'missing' },
          {
            name: 'available',
            enabled: false,
            version: '9.1.0',
            installed: false,
            availability: 'missing',
          },
        ],
      },
    },
    storage: {
      write: async (x) => {
        saved = x
        return true
      },
    },
  })
  await run({ op: 'save' })
  assert.deepEqual(saved, [{ name: 'missing', version: '?', enabled: false }])
})
