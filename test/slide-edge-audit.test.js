import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-slide-edge-audit/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
import { office, relationships } from './support/office.js'
const rect = (id, x, attr = '') =>
  '<p:sp><p:nvSpPr><p:cNvPr id="' +
  id +
  '" name="PRIVATE"/></p:nvSpPr><p:spPr><a:xfrm ' +
  attr +
  '><a:off x="' +
  x +
  '" y="10"/><a:ext cx="20" cy="10"/></a:xfrm></p:spPr></p:sp>'
test('classifies axis-aligned shapes, translated groups and unknown rotation', async () => {
  const f = office({
    'ppt/presentation.xml':
      '<presentation><sldIdLst><sldId r:id="one"/></sldIdLst><sldSz cx="100" cy="50"/></presentation>',
    'ppt/_rels/presentation.xml.rels': relationships([['one', 'slide', 'slides/slide4.xml']]),
    'ppt/slides/slide4.xml':
      '<sld><spTree>' +
      rect(1, 80) +
      rect(2, 90) +
      rect(3, -21) +
      rect(4, 10, 'rot="60000"') +
      '<grpSp><grpSpPr><xfrm><off x="80" y="0"/><ext cx="30" cy="30"/><chOff x="0" y="0"/><chExt cx="30" cy="30"/></xfrm></grpSpPr>' +
      rect(5, 5) +
      '</grpSp></spTree></sld>',
  })
  const [s, z] = await check({ 'x.pptx': f }, 'x.pptx')
  assert.match(s, /inside 1.*clipped 2.*outside 1.*unknown 1/i)
  assert.match(s, /#5.*right/)
  assert.match(z, /未知|待核/)
  await assert.rejects(
    check({ 'x.pptx': office({ 'ppt/presentation.xml': '<presentation/>' }) }, 'x.pptx'),
  )
})
