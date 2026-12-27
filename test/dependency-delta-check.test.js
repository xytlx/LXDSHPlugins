import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-dependency-delta-check/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
test('dependency group shifts, registry sources and script changes hide commands and addresses', async () => {
  const a = { devDependencies: { example: '^1' }, scripts: { run: 'PRIVATE', test: 'ok' } },
    b = {
      dependencies: { example: 'git+https://PRIVATE/x' },
      scripts: { build: 'PRIVATE', test: 'new' },
    }
  const [s, z] = await check({ a: JSON.stringify(a), b: JSON.stringify(b) }, 'a | b')
  assert.match(s, /example.*devDependencies.*dependencies/)
  assert.match(s, /registry.*git/)
  for (const re of [/build.*added/, /test.*changed/, /run.*removed/]) assert.match(s, re)
  assert.match(z, /脚本/)
  await assert.rejects(check({ a: '{}', b: '{"dependencies":{"x":1}}' }, 'a | b'))
})
