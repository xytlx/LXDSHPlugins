import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { runInNewContext } from 'node:vm'
const at = (path) => new URL('../' + path, import.meta.url)
const read = (path) => readFile(at(path), 'utf8')
test('120 separate bundles with distinct command, locale, icon and package IDs', async () => {
  const all = JSON.parse(await read('tooling/panels.json')).concat(
    JSON.parse(await read('tooling/workshop/tools.json')),
  )
  for (const key of ['identity', 'id', 'command', 'path'])
    assert.equal(new Set(all.map((x) => x[key])).size, 120)
  for (const p of all.slice(100)) {
    const dir = 'packages/' + p.id + '/'
    const pkg = JSON.parse(await read(dir + 'package.json'))
    assert.equal(pkg.version, '0.5.0')
    assert.equal(pkg.name, p.id)
    assert.equal(pkg.dependencies, undefined)
    for (const f of pkg.files) assert.ok((await read(dir + f)).length > 0)
    let client
    runInNewContext(await read(dir + 'src/client.js'), {
      window: {
        __ModuleLoader__: {
          load(v) {
            client = v
          },
        },
      },
    })
    assert.equal(client.id, p.id)
    const { run } = await import(at(dir + 'src/feature.js'))
    const a = await run(p.sample),
      b = await run(p.sample, { zh: true })
    assert.ok(a.rows.length, p.id)
    assert.deepEqual(a.counts, b.counts)
    for (const row of a.rows) assert.ok(p.states[row[0]], row[0])
    assert.match(await read(dir + 'README.md'), new RegExp(p.id + '-0.5.0.tgz'))
  }
})
test('file selection preserves bytes, reads fragmented UTF-8 and validates paths', async () => {
  const { lines, zip } = await import('../tooling/workshop/files.js')
  const rows = []
  for await (const l of lines(new Blob(['中文\nabc\nx']), 2)) rows.push(l)
  assert.deepEqual(rows, ['中文', 'abc', 'x'])
  assert.ok((await zip({ '文.txt': 'a' })).size > 50)
  await assert.rejects(zip({ '../p': 'b' }))
})

test('every no-argument demonstration runs through its actual Host command', async () => {
  const panels = JSON.parse(await read('tooling/workshop/tools.json'))
  for (const p of panels) {
    const { apply } = await import(at('packages/' + p.id + '/src/index.js'))
    let cmd
    await apply({
      commands: {
        register: (arg) => {
          cmd = arg
        },
      },
      get() {},
      effect() {},
    })
    const agent = {}
    const call = (rawInput) => cmd.handler({ rawInput, agent, signal: AbortSignal.timeout(5000) })
    assert.equal((await call('demo')).kind, 'success', p.command)
    assert.equal((await call('demo file')).kind, 'error')
    assert.match((await call('zh-CN')).text, /已选择/)
    assert.ok((await call('demo')).text.includes(p.title[1]))
    assert.ok((await call('show')).text.includes(p.title[1]))
  }
})

test('localized sample commands format the same measurements in the requested language', async () => {
  const { create } = await import('../packages/lx-snapshot-headroom/src/feature.js')
  const r = await create()()
  assert.match(r.rows[0][1], /缺口/)
  assert.match(r.rows[0][0], /Shortfall/)
})
