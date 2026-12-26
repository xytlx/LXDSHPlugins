import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-deliverable-stamp/src/feature.js'
import { run, text, io } from '../tooling/fixture-files.js'

test('session-bound receipt, same length replacement, missing, untouched, added and cleared', async () => {
  const fn = create({ ctx: {} }),
    agent = {},
    source = { a: 'alpha', b: 'beta', c: 'same', d: 'new' }
  const files = io(source)
  const cmd = (op, arg = '', who = agent, user = true) =>
    fn({ op, arg, files, agent: who, user, signal: new AbortController().signal })
  await cmd('check', 'a | b | c')
  assert.match(text(await cmd('save')), /3 files/)
  source.a = 'bravo'
  delete source.b
  const diff = await cmd('check', 'a | b | c | d')
  assert.match(text(diff), /Changed.*a/)
  assert.match(text(diff), /Unavailable.*b/)
  assert.match(text(diff), /Unchanged.*c/)
  assert.match(text(diff), /New.*d/)
  assert.doesNotMatch(text(diff), /alpha|bravo|beta/)
  assert.match(text(await cmd('check', 'a', {})), /No baseline/)
  await cmd('clear')
  assert.match(text(await cmd('check', 'a')), /No baseline/)
})
test('agent tools cannot stage a baseline or replace a user selection', async () => {
  const fn = create({ ctx: {} }),
    agent = {},
    files = io({ a: 'foo', b: 'bar' })
  const cmd = (op, arg, user = false) =>
    fn({ op, arg, files, agent, user, signal: new AbortController().signal })
  await cmd('check', 'a')
  await assert.rejects(cmd('save', '', true))
  await cmd('check', 'a', true)
  await cmd('check', 'b')
  await cmd('save', '', true)
  assert.match(text(await cmd('check', 'a', true)), /Unchanged.*a/)
  await assert.rejects(cmd('check', 'a | a', true))
})

test('an agent check must not expose other paths or the manual receipt', async () => {
  const check = create({ ctx: {} })
  const shared = {
    agent: {},
    signal: new AbortController().signal,
    files: io({ 'public.txt': '1', 'private-name.md': '2' }),
  }
  await check({ ...shared, op: 'check', arg: 'public.txt | private-name.md', user: true })
  await check({ ...shared, op: 'save', user: true })
  const agentReport = text(await check({ ...shared, op: 'check', arg: 'public.txt', user: false }))
  assert.doesNotMatch(agentReport, /private-name|Not checked|Unchanged/i)
  const manual = text(await check({ ...shared, op: 'check', arg: 'public.txt', user: true }))
  assert.match(manual, /private-name/)
})
