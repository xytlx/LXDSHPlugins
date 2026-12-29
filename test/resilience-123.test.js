import {test} from 'node:test'
import assert from 'node:assert/strict'
import {diagnose} from '../packages/lx-profile-sieve-lab/src/feature.js'
const all=Array.from({length:120},(_,i)=>'plugin'+i)
for(const group of [[42],[0,119],[11,27,92]]){
 test('123 isolate '+group.length+' and verify repair',async()=>{
   const target=group.map(i=>all[i])
   const r=await diagnose(all,async (phase,list)=>phase==='target'&&target.every(k=>list.includes(k))?'missing':true)
   assert.equal(r.state,'repaired');assert.deepEqual(r.minimal,target)
   assert.ok(r.trials.filter(t=>t.phase==='repair').length>=3)
 })
}
test('123 conflicting *order*, no false blame on flaky trials or baseline failure',async()=>{
 const d=await diagnose(all.slice(0,5),async (mode,a)=>mode==='target'&&a.join('').includes('plugin1plugin2plugin3')?'missing':true)
 assert.ok(d.orderSensitive)
 assert.equal((await diagnose(all,async()=>false)).state,'baseline')
 let i=0
 assert.equal((await diagnose(all,async mode=>mode!=='target'||++i%2===0?true:'failure')).state,'unstable')
})
test('123 unexpected failure is not the original failure',async()=>{
 const d=await diagnose(['aa','bb'],async(m,a)=>m==='target'?(a.length===2?'runtime':'missing-dependency'):true)
 assert.equal(d.state,'inconclusive')
})

test('123 do not certify a repair when the original installation is nondeterministic',async()=>{
 let count=0
 const r=await diagnose(['one'],async (stage,items)=>!items.length||stage==='base'||(stage==='target'&&++count<=5?'error':true),{repair:false})
 assert.notEqual(r.state,'repaired')
})
