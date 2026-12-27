import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-markdown-paste-grid/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
test('the selected pipe table exports as guarded TSV, ignoring sample code', async () => {
  const f = [
    '|demo|',
    '|---|',
    '|first|',
    '',
    '~~~',
    '|a|',
    '|---|',
    '~~~',
    'x | y | z',
    ':---|---:|:---:',
    'a\\|b | =1+1 | next<br />line',
    '1 | +8 | \x60a\\|c\x60',
  ].join('\n')
  const [s, z] = await check({ f }, 'f | 2')
  assert.match(s, /x\ty\tz\na\|b\t'=1\+1\tnext\\nline\n1\t'\+8\ta\|c$/u)
  assert.doesNotMatch(s, /first/)
  assert.match(z, /2 处|保护 2/)
  await assert.rejects(check({ f }, 'f | 3'))
  await assert.rejects(check({ f: 'A|B\n---|---\na|b|c' }, 'f | 1'))
})
test('ignores a quoted formula only when the first character already forces text', async () => {
  const [s] = await check({ f: '|Title|\n|---|\n|\u200b@SUM()|\n|safe|' }, 'f | 1')
  assert.match(s, /'\u200b@SUM/)
})
