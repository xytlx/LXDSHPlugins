import test from 'node:test'
import assert from 'node:assert/strict'
import { artifact } from '../tooling/web-dock.js'
import { readReport, selectRows } from '../tooling/report-view.js'
import panels from '../tooling/panels.json' with { type: 'json' }
test('the data command copies only the original data, including CRLF, empty lines and an embedded marker', () => {
  const raw = 'a\tb\r\n\r\n— Copyable data —\nXYZ\n'
  const content = 'Sample · result\ncheck\n— Copyable data —\n' + raw
  const view = readReport({ copyData: true, identity: 'Sample' }, content)
  assert.equal(view.data, raw)
  assert.deepEqual(view.notes, ['check'])
  assert.equal(view.head, 'result')
  assert.equal(readReport({ copyData: false }, content).data, null)
  assert.equal(readReport({ copyData: true }, 'A\n— 可复制数据 —\nx').data, 'x')
})
test('dashboard chart scale and filtering keep missing distinct from zero and filter without re-reading', () => {
  const input =
    'Title\ninfo\nA\t0 %\tzero\tclean\nB\t—\tunknown\tReview\nC\t25 %\tmeasured\tCase\nD\t-1 ms\tbad\tno\nFooter'
  const view = readReport({ dashboard: true }, input)
  assert.deepEqual(view.notes, ['info', 'D\t-1 ms\tbad\tno', 'Footer'])
  assert.deepEqual(view.groups, ['zero', 'unknown', 'measured'])
  assert.deepEqual(
    view.bars.map((x) => x.width),
    [0, null, 25],
  )
  assert.equal(selectRows(view, 'review', 1).length, 1)
  assert.equal(selectRows(view, 'case', 1).length, 0)
  assert.equal(selectRows(view, 'C', -1).length, 2)
})
test('new clients support keyboard and explicit report copying with no HTML insertion or network calls', () => {
  for (const d of panels.slice(60)) {
    const src = artifact(d)
    for (const label of [
      'Copy report',
      '复制报告',
      'Back to result',
      'aria-label',
      'Copy data',
      'Filter rows',
    ])
      assert.ok(src.includes(label))
    assert.doesNotMatch(src, /innerHTML|clipboard\.read|fetch\(|eval\(|new Function/u)
  }
})
