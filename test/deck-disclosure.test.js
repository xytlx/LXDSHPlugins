import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-deck-disclosure/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
import { office, relationships } from './support/office.js'
const notes = (body) =>
  '<p:notes><p:cSld><p:spTree><p:sp><p:nvSpPr><p:nvPr><p:ph type="sldNum"/></p:nvPr></p:nvSpPr><p:txBody><a:p><a:r><a:t>PRIVATE</a:t></a:r></a:p></p:txBody></p:sp>' +
  body +
  '</p:spTree></p:cSld></p:notes>'
const deck = (extra = {}) =>
  office({
    'ppt/presentation.xml':
      '<p:presentation><p:sldIdLst><p:sldId r:id="r7"/><p:sldId r:id="r2"/></p:sldIdLst></p:presentation>',
    'ppt/_rels/presentation.xml.rels': relationships([
      ['r2', 'slide', 'slides/slide2.xml'],
      ['r7', 'slide', 'slides/slide7.xml'],
    ]),
    'ppt/slides/slide7.xml': '<p:sld show="0"/>',
    'ppt/slides/slide2.xml': '<p:sld/>',
    'ppt/slides/_rels/slide7.xml.rels': relationships([
      ['r1', 'notesSlide', '../notesSlides/notesSlide6.xml'],
      ['r2', 'comments', '../comments/comment2.xml'],
    ]),
    'ppt/slides/_rels/slide2.xml.rels': relationships([
      ['r1', 'notesSlide', '../notesSlides/notesSlide4.xml'],
    ]),
    'ppt/notesSlides/notesSlide6.xml': notes(
      '<p:sp><p:nvSpPr><p:nvPr><p:ph type="body"/></p:nvPr></p:nvSpPr><p:txBody><a:p><a:r><a:t>PRIVATE</a:t></a:r></a:p></p:txBody></p:sp>',
    ),
    'ppt/notesSlides/notesSlide4.xml': notes(''),
    'ppt/comments/comment2.xml': '<p:cmLst><p:cm><p:text>PRIVATE</p:text></p:cm></p:cmLst>',
    ...extra,
  })
test('uses presentation order, excludes page number placeholders and counts classic comments', async () => {
  const [en, zh] = await check({ 'd.pptx': deck() }, 'd.pptx')
  assert.match(en, /Slide 1 · hidden · notes 1 · comments 1/)
  assert.match(zh, /第 2 页 · 可见 · 备注 0 · 批注 0/)
})
test('missing or external relationships are unverified', async () => {
  const [en] = await check(
    {
      'd.pptx': deck({
        'ppt/_rels/presentation.xml.rels': relationships([['r2', 'slide', 'slides/slide2.xml']]),
      }),
    },
    'd.pptx',
  )
  assert.match(en, /Slide 1 · unverified/)
  const [changed] = await check(
    {
      'd.pptx': deck({
        'ppt/slides/_rels/slide2.xml.rels': relationships([
          ['n', 'notesSlide', 'https://PRIVATE', true],
        ]),
      }),
    },
    'd.pptx',
  )
  assert.match(changed, /Slide 2 .*unverified/)
})
test('an unlinked speaker-notes part is not silently overlooked', async () => {
  const [en] = await check(
    { 's.pptx': deck({ 'ppt/notesSlides/notesSlide8.xml': notes('') }) },
    's.pptx',
  )
  assert.match(en, /Unverified note or comment parts · 1/)
})
