import { test } from 'node:test'
import assert from 'node:assert/strict'
import {zstdCompressSync} from 'node:zlib'
import {merge} from '../packages/lx-session-reweave/src/feature.js'
const header={type:'session',id:'1c0fd7ff-4fca-4fd1-8c5e-770d65dfbe08',version:4,createdAt:777,isSeeded:false,delegationDepth:0}
const rows=Array.from({length:120},(_,seq)=>({seq,time:888+seq,type:seq%2?'turn/end':'turn/start',data:{turn:1+Math.floor(seq/2)}}))
const enc=(rows,h=header)=>Buffer.from([h,...rows].map(x=>JSON.stringify(x)).join('\n')+'\n')
const a=enc(rows.slice(0,80)), b=enc(rows.slice(60))
test('122 reconstruct unique overlap in either order and encoding',()=>{
 for (const copies of [[a,b],[b,a],[a,zstdCompressSync(b)]]){
  const out=merge(copies)
  assert.equal(out.bytes.toString(),enc(rows).toString())
  assert.equal(out.count,120)
 }
})
test('122 no ambiguity, gap, half-turn, cross-session, seeded or unsafe id',()=>{
 for (const bad of [enc(rows.slice(80)),enc(rows.slice(70),{...header,id:'../../no'}),enc(rows.slice(70),{...header,isSeeded:true}),enc(rows.slice(65),{...header,createdAt:776}),enc([{...rows[66],time:2},...rows.slice(67)]),b.subarray(0,b.length-1),enc(rows.slice(60,-1))])assert.throws(()=>merge([a,bad]))
})

test('122 reject missing turn ids and duplicate keys instead of normalizing damage',()=>{
 const broken=rows.map(e=>({...e,data:{}}))
 assert.throws(()=>merge([enc(broken.slice(0,80)),enc(broken.slice(60))]))
 const ambiguous=Buffer.from(b.toString().replace('"seq":60','"seq":20,"seq":60'))
 assert.throws(()=>merge([a,ambiguous]))
})
