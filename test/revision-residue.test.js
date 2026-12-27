import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-revision-residue/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
import { office } from './support/office.js'
test('tracked edits, anchored comments and orphans do not disclose the author or content', async () => {
  const doc = office({
    'word/document.xml':
      '<w:document><w:ins w:author="PRIVATE"/><w:commentRangeStart w:id="1"/><w:commentRangeEnd w:id="1"/><w:commentReference w:id="1"/><w:commentReference w:id="3"/></w:document>',
    'word/header2.xml': '<w:hdr><w:del>PRIVATE</w:del></w:hdr>',
    'word/comments.xml':
      '<w:comments><w:comment w:id="1">PRIVATE</w:comment><w:comment w:id="2"/></w:comments>',
  })
  const [s, z] = await check({ 'x.docx': doc }, 'x.docx')
  for (const key of ['insertions 1', 'deletions 1', 'linked 1', 'orphan 1', 'missing 1', 'header2'])
    assert.ok(s.includes(key), s)
  assert.match(z, /批注/)
  await assert.rejects(
    check({ 'x.docx': office({ 'word/document.xml': '<!DOCTYPE item><document/>' }) }, 'x.docx'),
  )
})
