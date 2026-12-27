import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-schema-type-check/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
test('schema paths are escaped and plain object types are accepted', async () => {
  const list = [
    { name: 'safe', inputSchema: { type: 'object', properties: { x: { type: 'string' } } } },
    {
      name: 'preview',
      inputSchema: {
        type: 'object',
        properties: { 'a/~': { type: 'array', items: { type: 'number', minimum: 0 } } },
      },
    },
  ]
  const [s, z] = await check(
    { 'tools.json': JSON.stringify({ result: { tools: list } }) },
    'tools.json',
  )
  assert.match(s, /1\/2/)
  assert.match(s, /preview.*\/properties\/a~1~0\/items\/minimum/u)
  assert.doesNotMatch(s, /safe/)
  assert.match(z, /字段|工具/)
  await assert.rejects(check({ f: '{"tools":"PRIVATE"}' }, 'f'))
})
test('name collisions, malformed scalar constraints and undeclared required names', async () => {
  const t = {
    name: 'tool',
    inputSchema: {
      type: 'object',
      required: ['y'],
      properties: { x: { type: 'string', enum: [2] } },
    },
  }
  const [s] = await check({ f: JSON.stringify([t, t]) }, 'f')
  assert.match(s, /duplicate/i)
  assert.match(s, /\/required/)
  assert.match(s, /\/enum/)
})
