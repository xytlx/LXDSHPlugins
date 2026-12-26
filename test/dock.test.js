import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { runInNewContext } from 'node:vm'
import { present, subscribeResults, artifact } from '../tooling/web-dock.js'
import panels from '../tooling/panels.json' with { type: 'json' }

const config = panels[0]
const output = (text) => ({ kind: 'success', text })

test('a page in the Web dock keeps the exact input and recognizes the next command only in the heading', () => {
  const value = present(
    config,
    output('Bytes [0, 21) / 24 · Continue with /lxread next\n\n\uFEFF<script> 你好\n\n'),
  )
  assert.equal(value.page.start, 0)
  assert.equal(value.page.next, true)
  assert.equal(value.content, '\uFEFF<script> 你好\n\n')
  assert.equal(value.zh, false)
  const last = present(config, output('字节 [21, 24) / 24 · 已读完\n\n/lxread next'))
  assert.equal(last.page.next, false)
  assert.equal(last.zh, true)
  assert.equal(last.content, '/lxread next')
})

test('Web acknowledgement is bound to this session and command, unmounted listeners retain nothing', () => {
  const feed = subscribeResults(config)
  const results = []
  const off = feed.listen('one', (x) => results.push(x))
  feed.emit('other', 'lxread', output('Other session'))
  assert.deepEqual(results, [])
  feed.emit('one', 'lxread', output('LXByteSelvedge · 超长文本续读\n用法'))
  assert.equal(results[0].zh, true)
  feed.emit('one', 'unrelated', output('Do not keep'))
  assert.equal(results.at(-1), null)
  off()
  feed.emit('one', 'lxread', output('ignore'))
  assert.equal(results.length, 2)
})

test('DSH browser artifacts are self-contained and register only through the public input dock', async () => {
  for (const def of panels) {
    const file = await readFile(
      new URL('../packages/' + def.id + '/src/client.js', import.meta.url),
      'utf8',
    )
    assert.equal(file, artifact(def))
    let registration
    runInNewContext(file, {
      window: {
        __ModuleLoader__: {
          load: (d) => {
            registration = d
          },
        },
      },
    })
    assert.equal(registration.id, def.id)
    const api = registration.factory((id) => {
      assert.equal(id, 'react')
      return {}
    })
    const slots = []
    api.apply({
      effect: (fn) => fn(),
      locale: { register: () => () => {} },
      on: (name, fn) => {
        assert.equal(name, 'command/executed')
        assert.equal(typeof fn, 'function')
      },
      slots: {
        inject: (name, fn) => fn(),
        register: (desc, component) => slots.push([desc, component]),
      },
    })
    assert.equal(slots.length, 1)
    assert.equal(slots[0][0].name, 'conversation.input.dock')
    assert.equal(slots[0][0].inject('test').lxSession, 'test')
    assert.equal(typeof slots[0][1], 'function')
    assert.doesNotMatch(
      file,
      /dangerouslySetInnerHTML|innerHTML|fetch\(|\.localStorage|document\.querySelector|new WebSocket/,
    )
  }
})
