import test from 'node:test'
import assert from 'node:assert/strict'
import { createCommand, createDispatch } from '../packages/lx-byte-selvedge/src/command.js'
import { createInteraction } from '../packages/lx-byte-selvedge/src/interaction.js'

const page = {
  start: 0,
  end: 4,
  total: 8,
  done: false,
  text: 'ABCD',
  next_cursor: '12345678-1111-1111-1111-123456789012',
}
const last = { start: 4, end: 8, total: 8, done: true, text: 'EFGH', next_cursor: '' }
const agent = {}
function fake(run) {
  const ui = createInteraction({ get: () => null, set: async () => {} })
  const handler = createCommand(ui, run)
  return (rawInput, user = agent, signal = AbortSignal.timeout(4000)) =>
    handler({ agent: user, rawInput, signal })
}

test('explicit open and next in a single session, no prefetch, preserving language and text', async () => {
  const args = []
  const cmd = fake(async (_agent, input) => {
    args.push(input)
    return args.length === 1 ? page : last
  })
  const first = await cmd(' open data/name with spaces.txt')
  assert.equal(first.kind, 'success')
  assert.equal(args.length, 1)
  assert.deepEqual(args[0], { file_path: 'data/name with spaces.txt' })
  assert.ok(first.text.endsWith(page.text))
  assert.match(first.text, /\/lxread next/)
  assert.doesNotMatch(first.text, /12345678/)
  assert.equal((await cmd('next', {})).kind, 'error')
  await cmd('zh-CN')
  const second = await cmd('next')
  assert.deepEqual(args[1], { file_path: 'data/name with spaces.txt', cursor: page.next_cursor })
  assert.match(second.text, /已读完/)
  assert.ok(second.text.endsWith(last.text))
  assert.equal((await cmd('next')).kind, 'error')
  assert.equal(args.length, 2)
})

test('unsafe, missing and multiline arguments are never dispatched', async () => {
  let count = 0
  const cmd = fake(async () => {
    count++
    return page
  })
  for (const s of [
    'open',
    'open ../foo',
    'open /foo',
    'open x\nfile',
    'open C:/path',
    'next 10',
    'open https://site.invalid/p',
    'opening data',
  ]) {
    assert.equal((await cmd(s)).kind, 'error', s)
  }
  assert.equal(count, 0)
})

test('stop forgets the command cursor, and concurrent next cannot consume it twice', async () => {
  let release
  let calls = 0
  const cmd = fake(async () => {
    if (calls++)
      await new Promise((r) => {
        release = r
      })
    return page
  })
  await cmd('open data.txt')
  const first = cmd('next')
  assert.equal((await cmd('next')).kind, 'error')
  release()
  await first
  assert.equal((await cmd('stop')).kind, 'success')
  assert.equal((await cmd('next')).kind, 'error')
  assert.equal(calls, 2)
})

test('failure offers recovery without sharing internal logs and an aborted call cannot return data', async () => {
  const cmd = fake(async () => {
    throw Error('private diagnostic')
  })
  const failure = await cmd('open sample.txt')
  assert.equal(failure.kind, 'error')
  assert.doesNotMatch(failure.text, /private/)
  assert.match(failure.text, /\/lxread/)
  const cancel = new AbortController()
  const cancelled = fake(async () => {
    cancel.abort()
    return page
  })
  assert.equal((await cancelled('open sample.txt', agent, cancel.signal)).kind, 'error')
  assert.equal((await cancelled('next')).kind, 'error')
})

test('a failed new selection cannot accidentally continue the previously open file', async () => {
  let calls = 0
  const doIt = fake(async () => {
    calls++
    return page
  })
  await doIt('open prior.txt')
  assert.equal((await doIt('open ../other.txt')).kind, 'error')
  assert.equal((await doIt('next')).kind, 'error')
  assert.equal(calls, 1)
})

test('expired cursor errors explain how to reopen a file and never copy a host diagnostic', async () => {
  const env = {
    on() {},
    tools: {
      get: () => ({}),
      execute: async () => ({
        results: [
          {
            result: {
              isError: true,
              content: [{ type: 'text', text: 'Error [LXBS_CURSOR] private location' }],
            },
          },
        ],
      }),
    },
  }
  const invoke = createDispatch(env)
  await assert.rejects(
    invoke(agent, { file_path: 'doc.txt' }, AbortSignal.timeout(200)),
    (e) => e.code === 'CURSOR' && !e.message.includes('private'),
  )
})

test('dispatch refuses absent or denied tools and correlates PTC results to their own root call', async () => {
  let listener
  let mode = 'absent'
  const env = {
    on: (_name, fn) => {
      listener = fn
    },
    tools: {
      get: (name) => (name === mode ? { name } : undefined),
      execute: async ({ calls }) => {
        const call = calls[0]
        if (call.name === 'run_code') {
          const code = JSON.parse(call.arguments).code
          assert.ok(code.includes(JSON.stringify({ file_path: 'a${sample}.txt' })))
          listener(
            { name: 'lx_read_text', rootCallId: 'another', agent },
            { isError: false, value: last },
          )
          listener({ name: 'lx_read_text', rootCallId: call.id, agent }, { isError: false, value: page })
          return { results: [{ result: { isError: false } }] }
        }
        return { results: [{ result: { isError: true } }] }
      },
    },
  }
  const run = createDispatch(env)
  const invoke = () => run(agent, { file_path: 'a${sample}.txt' }, AbortSignal.timeout(1000))
  await assert.rejects(invoke)
  mode = 'lx_read_text'
  await assert.rejects(invoke)
  mode = 'run_code'
  assert.deepEqual(await invoke(), page)
})
