import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import * as dock from '../tooling/web-dock.js'
import { readReport } from '../tooling/report-view.js'
import panels from '../tooling/panels.json' with { type: 'json' }

test('a rejected command replaces the last success, including on bilingual redisplay', async () => {
  for (const panel of panels.slice(1)) {
    const {createUserCommand} = await import('../packages/' + panel.id + '/src/user-command.js')
    let calls = 0
    const run = createUserCommand(panel, null, async () => {
      calls++
      return {head:['old result','之前的数据'], rows:[]}
    })
    const agent = {}
    const command = (rawInput, owner = agent) =>
      run({agent:owner, signal:new AbortController().signal, rawInput})
    assert.equal((await command(panel.verb + (panel.noInput ? '' : ' input'))).kind, 'success', panel.id)
    assert.equal((await command('invalid\narguments')).kind, 'error')
    await command('zh-CN')
    const out = await command('show')
    assert.equal(out.kind, 'error', panel.id)
    assert.match(out.text, /参数有误/)
    assert.doesNotMatch(out.text, /之前的数据/)
    assert.equal((await command('show', {})).kind, 'success')
    assert.equal(calls, 1)
  }
})

test('Escape during composition or local cancellation leaves the work area open', () => {
  const escape = {key:'Escape'}
  assert.equal(dock.dismiss(escape), true)
  for (const options of [{nativeEvent:{isComposing:true}}, {isComposing:true}, {keyCode:229},
                         {defaultPrevented:true}, {key:'Enter'}])
    assert.equal(dock.dismiss({...escape, ...options}), false)
  for (const panel of panels) assert.match(dock.artifact(panel), /if\s*\(dismiss\(e\)\)/)
})

test('every result panel has opt-in copy, with reader text kept apart from the cursor', () => {
  for (const panel of panels) {
    const client = dock.artifact(panel)
    assert.match(client, panel.reader ? /Copy segment/ : /Copy report/, panel.id)
    assert.ok(client.includes('clipboard.writeText'))
    assert.doesNotMatch(client, /clipboard\.read|document\.execCommand/u)
  }
})

test('chart scales are independent per unit, missing observations stay missing', () => {
  const input = 'Results\nA\t5 ms\tok\tx\nB\t10 ms\tok\ty\nC\t500 B\tok\tz\nD\t95 %\tgood\tp\nE\t—\tn/a\tx\nF\t0 ms\tok\tx\nG\t\tok\tx'
  const report = readReport({dashboard:true}, input)
  assert.deepEqual(report.bars.map(row => row.width), [50,100,100,95,null,0])
  assert.deepEqual(report.notes,['G\t\tok\tx'])
})

test('framework and icons use only achromatic, green, cyan, blue or violet hues', async () => {
  const files = ['icon.svg','tooling/gallery.css','tooling/web-dock.js','tooling/report-view.js',
    ...panels.map(p => 'packages/' + p.id + '/assets/icon.svg')]
  const violations = []
  for (const path of files) {
    const src = await readFile(new URL('../' + path, import.meta.url),'utf8')
    for (const [, rgb] of src.matchAll(/#([\da-f]{6})(?:[\da-f]{2})?\b/giu)) {
      const [r,g,b] = rgb.match(/../g).map(s => parseInt(s,16))
      const high = Math.max(r,g,b), range = high - Math.min(r,g,b)
      if (range < 4) continue
      const hue = ((high === r ? (g-b)/range : high === g ? 2+(b-r)/range : 4+(r-g)/range)+6)%6*60
      if (hue < 110 || hue > 285) violations.push(path + ' #' + rgb)
    }
  }
  assert.deepEqual(violations, [])
})
