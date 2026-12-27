import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-column-dictionary-kit/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
test('the generated dictionary is reusable and distinguishes identifiers from numbers', async () => {
  const [s] = await check({ f: 'id,v,flag\n001,2,true\n002,4,false' }, 'f')
  const dict = s.split('— Copyable data —\n').at(-1)
  const schema = JSON.parse(dict)
  assert.equal(schema.columns[0].kind, 'identifier')
  const [out, z] = await check(
    { d: dict, f: 'id,v,flag\n3,,true\n004,text,maybe\n005,0003,true' },
    'f | d',
  )
  for (const key of [
    'record 2',
    'identifier',
    'null',
    'record 3',
    'integer',
    'boolean',
    'record 4',
  ])
    assert.ok(out.includes(key), out)
  assert.match(z, /记录/)
  assert.match((await check({ d: dict, f: 'id,v,flag\n006,5,true' }, 'f | d'))[0], /0 violations/)
  await assert.rejects(check({ d: '{"columns":[]}', f: 'id\n1' }, 'f | d'))
})
