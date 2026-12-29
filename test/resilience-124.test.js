import {test} from 'node:test'
import assert from 'node:assert/strict'
import {mkdtemp,writeFile,readFile,rm} from 'node:fs/promises'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {createHash} from 'node:crypto'
import {deliver,complete} from '../packages/lx-report-parcel-gate/src/feature.js'
const receipt={scheduledAt:'2026-01-01T12:00:00.000Z',deliveredAt:'2026-01-01T12:00:01.000Z',messageId:'m1',targetSessionId:'s1'}
const rule={id:'daily',files:['daily.md','source.csv']}
const day=receipt.scheduledAt.slice(0,10)
const events=[{type:'turn/start',data:{turn:2}},{type:'user/message',data:{id:'m1',source:{kind:'schedule'}}},{type:'turn/end',data:{turn:2,reason:{kind:'completed'}}}]
test('124 require completed schedule, never accept an unrelated turn',()=>{
 assert.ok(complete(receipt,events));assert.ok(!complete(receipt,[...events.slice(0,2),events[0],events[2]]))
 assert.ok(!complete(receipt,events.slice(0,2)))
})
test('124 crash recovery, deduplication and missing parts',async t=>{
 const root=await mkdtemp(join(tmpdir(),'lx-test-'))
 t.after(()=>rm(root,{recursive:true,force:true}))
 const payload=['# Daily '+day+'\nPrepared results for the day.','item,value\na,1']
 const make=async(i)=>writeFile(join(root,rule.files[i]),payload[i])
 const item={id:rule.id,...receipt,files:rule.files.map((name,i)=>({name,sha256:createHash('sha256').update(payload[i]).digest('hex')}))}
 await make(0)
 const send=hook=>deliver(root,rule,item,receipt,events,hook)
 await assert.rejects(send())
 await make(1)
 await assert.rejects(send(()=>{throw Error('loss of power')}))
 const result=await send()
 assert.equal(result.state,'published')
 assert.equal((await send()).state,'duplicate')
 assert.equal(await readFile(join(root,result.folder,'daily.md'),'utf8'),payload[0])
 const bad={...receipt,scheduledAt:'2026-01-02T12:00:00.000Z'}
 await assert.rejects(deliver(root,rule,{...item,...bad},bad,events))
})

test('124 do not publish a stale attachment under a fresh manifest',async t=>{
 const root=await mkdtemp(join(tmpdir(),'lx-old-'))
 t.after(()=>rm(root,{recursive:true,force:true}))
 const payload=['# Daily '+day+' Summary of daily results.','stale']
 for(const [i,name]of rule.files.entries())await writeFile(join(root,name),payload[i])
 await (await import('node:fs/promises')).utimes(join(root,rule.files[1]),new Date(0),new Date(0))
 const item={id:rule.id,...receipt,files:rule.files.map((name,i)=>({name,sha256:createHash('sha256').update(payload[i]).digest('hex')}))}
 await assert.rejects(deliver(root,rule,item,receipt,events))
})
