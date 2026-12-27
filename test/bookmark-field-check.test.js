import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-bookmark-field-check/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
import { office } from './support/office.js'
test('cross-reference targets, adjacent field runs, duplicate case variants and anchors', async () => {
  const doc = office({
    'word/document.xml':
      '<document><bookmarkStart w:name="good"/><bookmarkStart w:name="dup"/><bookmarkStart w:name="Dup"/><fldSimple w:instr=" REF good "/><fldSimple w:instr=" PAGEREF dup "/><fldChar w:fldCharType="begin"/><instrText> NOTER</instrText><instrText>EF gone </instrText><fldChar w:fldCharType="separate"/><t>PRIVATE</t><fldChar w:fldCharType="end"/><hyperlink w:anchor="lost"/></document>',
  })
  const [s, z] = await check({ 'x.docx': doc }, 'x.docx')
  assert.match(s, /valid 1.*missing 2.*ambiguous 1/i)
  assert.match(s, /NOTEREF.*gone/)
  assert.match(s, /lost/)
  assert.match(z, /重名/)
  await assert.rejects(
    check({ 'x.docx': office({ 'word/document.xml': '<document><t></document>' }) }, 'x.docx'),
  )
})
