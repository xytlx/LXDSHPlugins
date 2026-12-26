import assert from 'node:assert/strict'
import test from 'node:test'
import { problem, display, report, resolveLink, segments } from '../tooling/runtime/kit.js'
import { createUserCommand } from '../tooling/runtime/user-command.js'
import { workspace } from '../tooling/runtime/workspace.js'

const cfg = {
  title: ['Link check', '检查链接'],
  identity: 'LXTest',
  heading: ['Help', '帮助'],
  intro: ['Enter a file', '输入文件'],
  detail: ['Relative path', '相对路径'],
  id: 'lx-test',
  command: 'lxtest',
  verb: 'check',
  hint: ['File', '文件'],
  action: ['Check', '检查'],
}
const build = ({ storage, perform } = {}) => {
  const agent = { session: {} }
  const command = createUserCommand(
    cfg,
    storage,
    perform || (async ({ arg }) => report(['Result', '结果'], [[arg, arg]])),
  )
  return (rawInput, who = agent) =>
    command({ agent: who, rawInput, signal: new AbortController().signal })
}

test('manual language is stored locally, survives failed storage, replays reports without performing work', async () => {
  for (const choice of ['bad', null, undefined, 'fr', 'zh'])
    assert.match((await build({ storage: { read: () => choice } })('help')).text, /Help/)
  let value,
    count = 0
  const storage = {
    read: () => value,
    write: async (v) => {
      value = v
      return true
    },
  }
  const c = build({
    storage,
    perform: async ({ arg }) => {
      count++
      return report(['Count', '次数'], [[arg, arg]])
    },
  })
  assert.match((await c('check Test中文')).text, /Count/)
  await c('zh-CN')
  assert.match((await c('show')).text, /次数\nTest中文/)
  assert.equal(count, 1)
  assert.match((await c('show', {})).text, /帮助/)
  assert.match((await build({ storage })('help')).text, /帮助/)
  await c('en')
  assert.match((await c('show')).text, /Count/)
  const offline = build({
    storage: {
      read() {
        throw Error()
      },
      write() {
        throw Error()
      },
    },
  })
  assert.match((await offline('zh-CN')).text, /未保存/)
  assert.match((await offline('help')).text, /帮助/)
})

test('explicit actions only, concurrency, cancellation, and errors omit host details', async () => {
  const c = build()
  for (const s of ['open file', 'check', 'check a\nb', 'en foo', 'a'.repeat(5000)])
    assert.equal((await c(s)).kind, 'error')
  const bad = build({
    perform: async () => {
      throw Error('secret-location')
    },
  })
  assert.doesNotMatch((await bad('check x')).text, /secret-location/)
  const safe = build({ perform: async () => problem('Bad input', '输入错误') })
  assert.match((await safe('check x')).text, /Bad input/)
  let release
  const lock = build({
    perform: () =>
      new Promise((r) => {
        release = r
      }),
  })
  const first = lock('check x')
  assert.equal((await lock('check y')).kind, 'error')
  release(report(['Done', '完成']))
  assert.equal((await first).kind, 'success')
})
test('relative link resolution and workspace file validation reject unsafe targets', () => {
  assert.deepEqual(segments('one.txt | 姓 名.csv'), ['one.txt', '姓 名.csv'])
  assert.equal(resolveLink('notes/x.md', '../a%20b.md'), 'a b.md')
  for (const s of [
    '../../out',
    '..%2f..%2fa',
    '%2e%2e/%2e%2e/a',
    '/C:/x',
    'foo%00bar',
    'http://evil',
    '\\\\x\\y',
    '~/bad',
  ])
    assert.throws(() => resolveLink('foo/x.md', s))
  assert.match(display(report(['A', '甲'], [['b', '乙']]), 1), /甲\n乙/)
})
test('workspace reads use checked ranges and detect changes before returning data', async () => {
  const session = { header: { cwd: 'C:/Demo' } }
  const controller = new AbortController()
  let altered = false,
    version = '1',
    link = false,
    n = 0,
    remote = false
  const ctx = {
    workingDirectory: { get: () => session.header.cwd, host: () => (remote ? 'ssh' : undefined) },
    fs: {
      lstat: async (name) => ({ type: name === 'C:/Demo' ? 'directory' : link ? 'symlink' : 'file' }),
      resolve: async (name) => ({ targetKey: name }),
      contains: () => true,
      stat: async () => ({ type: 'file', version, size: 6 }),
      readByteRange: async (target, { offset, length }) => {
        n++
        if (altered) version = '2'
        return Buffer.from('abcdef').subarray(offset, offset + length)
      },
    },
  }
  const file = workspace(ctx, { agent: { session }, signal: controller.signal })
  for (const p of ['../a', 'D:/a', 'CON.txt', 'x.', 'x:log', 'x/u*', 'x\\\\host', 'x//y'])
    await assert.rejects(file.info(p))
  assert.equal(await file.text('ok', 6), 'abcdef')
  await assert.rejects(file.bytes('ok', 5))
  assert.deepEqual(Buffer.from(await file.bytes('ok', 3, true)), Buffer.from('abc'))
  link = true
  await assert.rejects(file.info('ok'))
  link = false
  remote = true
  await assert.rejects(file.info('ok'))
  remote = false
  altered = true
  await assert.rejects(file.text('ok', 6))
  controller.abort()
  await assert.rejects(file.info('ok'))
  assert.equal(n, 3)
})

test('preference service can start after plugin application and open once across concurrent commands', async () => {
  let loaded = false,
    opens = 0,
    ready = false
  const invoke = build({
    storage: {
      async ready() {
        assert.equal(ready, true)
        opens++
        await Promise.resolve()
        loaded = true
      },
      read() {
        return loaded ? 'zh-CN' : 'en'
      },
    },
  })
  ready = true
  const out = await Promise.all([invoke('help'), invoke('help', {})])
  assert.equal(opens, 1)
  assert.ok(out.every((v) => v.text.includes('帮助')))
  const fallback = build({
    storage: {
      async ready() {
        throw Error('unavailable')
      },
    },
  })
  assert.match((await fallback('help')).text, /Help/)
})
