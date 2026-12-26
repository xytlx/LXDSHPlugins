import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-sheet-epoch-lens/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
import { book } from './support/office.js'
test('identifies 1904 files, shows the 1462-day offset and skips non-date cells', async () => {
  const bytes = book(
    '<c r="A1" s="1"><v>1.5</v></c><c r="B1"><v>60</v></c><c r="C1" s="1" t="s"><v>2</v></c>',
    { date1904: true },
  )
  const [en, zh] = await check({ 'a.xlsx': bytes }, 'a.xlsx')
  assert.match(en, /1904 system/)
  assert.match(en, /1904-01-02 12:00:00/)
  assert.match(en, /1900-01-01 12:00:00/)
  assert.match(zh, /1462 天/)
  assert.doesNotMatch(en, /B1|C1/)
})
test('handles the fictitious leap day, custom date formats and ordinary elapsed time', async () => {
  const styles =
    '<styleSheet><numFmts><numFmt numFmtId="166" formatCode="yyyy-mm-dd"/><numFmt numFmtId="167" formatCode="[h]:mm:ss"/></numFmts><cellXfs><xf numFmtId="0"/><xf numFmtId="166"/><xf numFmtId="167"/></cellXfs></styleSheet>'
  const bytes = book(
    '<c r="A1" s="1"><v>60.25</v></c><c r="B1" s="2"><v>20.5</v></c><c r="C1" s="1"><v>61</v></c>',
    { styles },
  )
  const [en, zh] = await check({ 'b.xlsx': bytes }, 'b.xlsx')
  assert.match(en, /1900-02-29.*fictitious/)
  assert.match(en, /1900-03-01/)
  assert.match(zh, /虚构/)
  assert.doesNotMatch(en, /B1/)
})
test('unsupported custom text, time-only styles, and out-of-range values cannot masquerade as dates', async () => {
  const styles =
    '<styleSheet><numFmts><numFmt numFmtId="181" formatCode="0 &quot;days&quot;"/></numFmts><cellXfs><xf numFmtId="0"/><xf numFmtId="181"/><xf numFmtId="20"/><xf numFmtId="14"/></cellXfs></styleSheet>'
  const val = book(
    '<c r="A1" s="1"><v>9</v></c><c r="B1" s="2"><v>0.3</v></c><c r="C1" s="3"><v>1e200</v></c>',
    { styles },
  )
  const [en] = await check({ 'f.xlsx': val }, 'f.xlsx')
  assert.doesNotMatch(en, /S1!/)
  assert.match(en, /Unverified cells 1/)
})
