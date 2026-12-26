import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-mcp-name-audit/src/feature.js'
import { run, text, io } from '../tooling/fixture-files.js'

const audit = async (list) =>
  text((await run(create, { 'm.json': JSON.stringify(list) }, 'm.json')).result)
test('ambiguous join and duplicate rows include both source positions', async () => {
  const collisions = await audit([
    { server: 'alpha', tools: ['b__c', 'b__c'] },
    { server: 'alpha__b', tools: ['c'] },
  ])
  assert.match(collisions, /mcp__alpha__b__c/)
  assert.match(collisions, /1\.1.*1\.2.*2\.1/)
  assert.match(collisions, /1 collision/)
  assert.match(
    await audit([
      { server: 'alpha', tools: ['read'] },
      { server: 'beta', tools: ['read'] },
    ]),
    /0 collisions/,
  )
})
test('lossy normalization uses DSH public naming rules, names can differ only by the suffix', async () => {
  const s = await audit([{ server: 'dev', tools: ['new.tool', 'new tool', 'x'.repeat(66)] }])
  assert.match(s, /0 collisions/)
  assert.match(s, /3 normalized/)
  assert.match(s, /mcp__dev__new_tool_[0-9a-f]{12}/)
  assert.match(await audit([{ server: 'bad!', tools: ['read'] }]), /invalid/i)
})
test('reject credentials, arbitrary server configs, null bytes, and unbounded tool lists', async () => {
  for (const list of [
    { mcpServers: {} },
    [{ server: 'a', token: 'secret', tools: ['test'] }],
    [{ server: 'ok', tools: ['a\0b'] }],
    [{ server: 'ok', tools: Array(2001).fill('a') }],
    [],
  ])
    await assert.rejects(audit(list))
})
