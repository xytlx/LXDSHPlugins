import {test} from 'node:test'
import assert from 'node:assert/strict'
import {vault} from '../packages/lx-output-span-port/src/vault.js'
test('125 read bound result from same session only. UTF-8 offsets and exact marker',()=>{
 let time=0
 const v=vault(()=>time),a={session:{id:'one'}},b={session:{id:'other'}}
 const data='1'.repeat(8191)+'中LX125界'+'2'.repeat(8192)
 const rec=v.store(a,'remote',data)
 assert.throws(()=>v.read(b,rec.id,0))
 assert.throws(()=>v.read(a,rec.id,8192))
 let bytes='',i=0
 while(i<rec.size){const out=v.read(a,rec.id,i);bytes+=out.text;i=out.next}
 assert.equal(bytes,data)
 assert.equal(v.find(a,rec.id,'中LX125'),8191)
 assert.throws(()=>v.read(a,'../../x',0))
 time=20*60*1000;assert.throws(()=>v.read(a,rec.id,0))
})
test('125 explicit release and replacement',()=>{
 const v=vault(),a={session:{id:'one'}}
 const r=v.store(a,'bound','ok')
 v.store(a,'bound','new');assert.throws(()=>v.read(a,r.id,0))
 v.clear(a);assert.equal(v.info(a),undefined)
})

test('125 capacity failure preserves the last usable result',()=>{
 const v=vault(),a={session:{id:'one'}}
 v.store(a,'first','untouched')
 assert.throws(()=>v.store(a,'second','ok',''))
 assert.equal(v.info(a).host,'first')
})
