import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-math-span-audit/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
test('ignores fenced and inline code as well as escaped currency, accepts same-line and closed display math', async () => {
  const sample = [
    '$$x+1$$',
    'Formula $x+y$ and \\$20',
    '~~~python',
    'print("$0")',
    '~~~',
    String.fromCharCode(96) + '$PRIVATE' + String.fromCharCode(96),
    '$$',
    'x+y',
    '$$',
  ].join('\n')
  const [en] = await check({ 'p.md': sample }, 'p.md')
  assert.match(en, /0 warnings/)
})
test('flags suspicious prices, unclosed inline spans, display blocks that swallow paragraphs and fence conflicts', async () => {
  const input = 'Price $10 and $20.\nOpen $x\n$$\n\nFollowing paragraph\n~~~txt\nPRIVATE\n~~~\n'
  const [en, zh] = await check({ 'p.md': input }, 'p.md')
  assert.match(en, /L1 · Currency/)
  assert.match(en, /L2 · Unclosed inline/)
  assert.match(en, /L3 · Unclosed display/)
  assert.match(zh, /跨越空行/)
  assert.match(en, /L6 · Code fence/)
})
test('bracket math and multi-character code runs stay balanced', async () => {
  const code = String.fromCharCode(96).repeat(2)
  const [en] = await check(
    { 'n.md': code + '$ignored' + code + '\n\\[x\\]\n\\(z\\)\n$4+5$\n\\$7' },
    'n.md',
  )
  assert.match(en, /0 warnings/)
})
