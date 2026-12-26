import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { run, text } from '../tooling/fixture-files.js'
import panels from '../tooling/panels.json' with { type: 'json' }
const scenarios = [
  [7, 'examples/stations.csv', 'Duplicate header', '表头重复'],
  [18, 'examples/tools.json', '1 collision', '1 处重名'],
  [42, 'examples/original.json | examples/next.json', 'Order changed', '共同项顺序变化'],
  [
    43,
    'examples/schedule.json | 90',
    '1 paired · 1 missing · 1 extra',
    '配对 1 · 缺回执 1 · 额外 1',
  ],
  [44, 'examples/roots.json', '1 duplicates · 1 nested', '重复 1 · 嵌套 1'],
  [45, 'examples/b.diff | examples/report.txt', 'shifted · L3 · +1', '偏移 · L3 · +1'],
  [46, 'examples/status.txt', 'Partial · table.csv', '部分暂存 · table.csv'],
  [48, 'examples/files.txt', 'unavailable 1', '不可用 1'],
  [50, 'examples/trees.txt | /demo/book/art/a.png', 'artwork · locked', 'artwork · 已锁定'],
  [51, 'examples/a.diff | examples/b.diff', 'Moved · report.txt', '仅位置变化 · report.txt'],
  [
    52,
    'examples/en.json | examples/zh-CN.json',
    'Placeholders · /heading',
    '占位符差异 · /heading',
  ],
  [58, 'examples/note.md', 'Currency or math', '可能为货币符号'],
  [
    59,
    'examples/note.md',
    '![Plot](../docs/icons/lx-table-intake.png)',
    '![Plot](../docs/icons/lx-table-intake.png)',
  ],
  [
    60,
    'examples/report.txt | examples/pasted.txt',
    'Prefix truncated · L3 · C1',
    '前缀截断 · L3 · C1',
  ],
]
const sampleFile = (path) => readFile(new URL('../' + path, import.meta.url))
for (const [n, arg, en, zh] of scenarios) {
  const panel = panels[n - 1]
  test(
    'walkthrough ' + n + ' uses the published files and reports the documented result',
    async () => {
      const { create } = await import('../packages/' + panel.id + '/src/feature.js')
      const names = arg.split(' | ').filter((x) => x.startsWith('examples/'))
      if (n === 48) names.push('examples/report.txt', 'examples/pasted.txt')
      const docs = Object.fromEntries(
        await Promise.all(names.map(async (s) => [s, await sampleFile(s)])),
      )
      const { result } = await run(create, docs, arg, panel.verb)
      const message = text(result),
        localized = text(result, 1)
      assert.ok(message.includes(en), message)
      assert.ok(localized.includes(zh), localized)
      const guide = (await sampleFile('examples/README.md')).toString()
      assert.ok(guide.includes('/' + panel.command + ' ' + panel.verb + ' ' + arg))
    },
  )
}
