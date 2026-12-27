import { expect, MiB, parts, smaller } from './limits.js'
import { bar, chart, same } from './charts.js'
import { scan } from './office-xml.js'
const categories = [
  ['duplicate', '重复键'],
  ['new failure', '新增失败'],
  ['persistent', '持续失败'],
  ['recovered', '已恢复'],
  ['skipped', '跳过'],
  ['missing', '未再出现'],
  ['new pass', '新增通过'],
  ['passed', '通过'],
]
function parse(xml) {
  const suites = [],
    out = new Map()
  let current,
    budget = 3 * MiB
  // The diagnostic payload is intentionally not part of test identity or status.
  const safe = xml.replace(/<!\[CDATA\[[\s\S]*?\]\]>/gu, '')
  scan(
    safe,
    ['testsuite', 'testsuites'],
    (k, a, p) => {
      if (k === 'testsuite') {
        suites.push(a.name ?? '')
        return
      }
      if (k === 'testcase') {
        expect(
          !current && p.at(-1) === 'testsuite' && a.name && a.name.length <= 512,
          'Cases need names and a parent testsuite.',
          '每个用例都需要名称与所属测试套件。',
        )
        const fields = [...suites, a.classname ?? '', a.name]
        if (fields.some((x) => x.length > 512) || out.size > 25000) smaller()
        const key = JSON.stringify(fields)
        if ((budget -= key.length) < 0) smaller()
        current = { key, display: fields.filter(Boolean).join(' / '), state: 'pass', count: 1 }
      }
      if (current && p.at(-1) === 'testcase') {
        if (k === 'failure' || k === 'error') current.state = 'fail'
        else if (k === 'skipped' && current.state !== 'fail') current.state = 'skip'
      }
    },
    (k) => {
      if (k === 'testsuite') suites.pop()
      if (k === 'testcase') {
        expect(current)
        const prior = out.get(current.key)
        if (prior) prior.count++
        else out.set(current.key, current)
        current = undefined
      }
    },
  )
  return out
}
function classify(l, r) {
  if (l?.count > 1 || r?.count > 1) return 0
  if (!r) return 5
  if (r.state === 'skip') return 4
  if (r.state === 'fail') return l?.state === 'fail' ? 2 : 1
  if (!l) return 6
  return l.state === 'fail' ? 3 : 7
}
export function create() {
  return async ({ files, arg }) => {
    const [a, b] = parts(arg, 2),
      left = parse(await files.text(a, 2 * MiB)),
      right = parse(await files.text(b, 2 * MiB))
    const groups = categories.map(() => [])
    for (const key of new Set([...left.keys(), ...right.keys()])) {
      const l = left.get(key),
        r = right.get(key),
        id = classify(l, r)
      const state = (x) => (x ? (x.count > 1 ? '×' + x.count : x.state) : '∅')
      const text = state(l) + ' → ' + state(r)
      const label = (r ?? l).display
      groups[id].push(
        bar(
          same(label),
          id === 0 ? (l?.count ?? 0) + (r?.count ?? 0) : 1,
          ['case', '项'],
          categories[id],
          same(text),
        ),
      )
    }
    const head = [0, 1].map((i) =>
      [1, 3, 2, 4, 5, 0, 6, 7].map((id) => categories[id][i] + ' ' + groups[id].length).join(' · '),
    )
    const totals = categories.flatMap((label, i) =>
      groups[i].length
        ? [
            bar(
              label,
              groups[i].length,
              ['cases', '项'],
              ['summary', '汇总'],
              ['Unique case keys', '独立用例键'],
            ),
          ]
        : [],
    )
    return chart(head, [...totals, ...groups.flat()])
  }
}
