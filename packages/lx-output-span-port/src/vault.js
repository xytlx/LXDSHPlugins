import {createHash,randomUUID} from 'node:crypto'
export function vault(clock=Date.now){
 const records=new Map()
 const session=agent=>{
  if(!agent?.session?.id)throw Error('Session unavailable')
  return agent.session
 }
 const clear=a=>{const key=session(a);records.get(key)?.bytes.fill(0);records.delete(key)}
 const sweep=()=>{for(const [k,r]of records)if(r.until<=clock()){r.bytes.fill(0);records.delete(k)}}
 const dispose=()=>{for(const r of records.values())r.bytes.fill(0);records.clear()}
 const get=(a,id)=>{
  sweep()
  const r=records.get(session(a))
  if(!r||r.id!==id)throw Error('Result unavailable')
  return r
 }
 function info(a){
  sweep()
  const r=records.get(session(a))
  if(!r)return
  const {id,host,size,hash,until}=r
  return {id,host,size,hash,until}
 }
 function canStore(a,size){
  sweep()
  const old=records.get(session(a))
  return (old||records.size<12)&&[...records.values()].reduce((n,r)=>n+r.size,size-(old?.size||0))<=192*1024*1024
 }
 return {info,clear,sweep,dispose,canStore,
  store(a,host,text,id=randomUUID()){
   if(typeof text!=='string'||!text||!text.isWellFormed()||Buffer.byteLength(text)>128*1024*1024)throw Error('Size')
   const size=Buffer.byteLength(text)
   if(!id||!canStore(a,size))throw Error('Full')
   const bytes=Buffer.from(text)
   const hash=createHash('sha256').update(bytes).digest('hex')
   clear(a)
   records.set(session(a),{id,host,bytes,hash,size,until:clock()+600000})
   return info(a)
  },
  find(a,id,query){
   if(typeof query!=='string'||!query||query.length>256||!query.isWellFormed())throw Error('Invalid text')
   return get(a,id).bytes.indexOf(query)
  },
  read(a,id,offset=0){
   const {bytes,size,hash}=get(a,id)
   if(!Number.isSafeInteger(offset)||offset<0||offset>=size||(bytes[offset]&192)===128)throw Error('Invalid UTF-8 offset')
   let end=Math.min(size,offset+8192)
   while(end<size&&(bytes[end]&192)===128)end--
   return {text:bytes.toString('utf8',offset,end),offset,next:end,size,hash}
  }}
}
