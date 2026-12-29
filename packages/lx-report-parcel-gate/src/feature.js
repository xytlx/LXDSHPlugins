import {mkdtemp,realpath,lstat,open,rename,readdir} from 'node:fs/promises'
import {join,resolve,isAbsolute} from 'node:path'
import {createHash} from 'node:crypto'
import {pick} from './choose.js'
const sha=data=>createHash('sha256').update(data).digest('hex')
const requireTrue=(ok,reason='invalid')=>{if(!ok)throw Error(reason)}
const stamp=d=>{requireTrue(typeof d==='string'&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString()===d);return d.replaceAll(':','-')}
const prefix=id=>'LX-'+sha(id).slice(0,20)+'-'
export function complete(receipt,events){
 let active=null,seen=false
 for(const e of events){
  if(e.type==='turn/start'){active=e.data.turn;seen=false}
  if(active!==null&&e.type==='user/message'&&e.data.id===receipt.messageId&&e.data.source?.kind==='schedule')seen=true
  if(e.type==='turn/end'){
   if(seen)return active===e.data.turn&&e.data.reason?.kind==='completed'
   active=null
  }
 }
 return false
}
function safeName(name){
 return typeof name==='string'&&name.length<=128&&/^[\p{L}\p{N}_ -]+(?:\.[\p{L}\p{N}_ -]+)*\.(?:md|txt|json|pdf|csv|png|xlsx|docx)$/iu.test(name)&&!(/^(?:aux|con|prn|nul|com\d|lpt\d)\s*\./i.test(name))&&!['receipt.json','rule.json','delivery.json'].includes(name.toLowerCase())
}
async function read(file,max=65536,after=0){
 requireTrue(await realpath(file)===resolve(file)&&!(await lstat(file)).isSymbolicLink(),'unsafe')
 const h=await open(file,'r')
 try{
  const s=await h.stat()
  requireTrue(s.isFile()&&s.nlink===1&&s.size>0&&s.size<=max,'invalid')
  requireTrue(s.mtimeMs>=after,'stale')
  const buffer=Buffer.alloc(s.size);let i=0
  while(i<s.size){const {bytesRead}=await h.read(buffer,i,s.size-i,i);requireTrue(bytesRead);i+=bytesRead}
  requireTrue((await h.stat()).mtimeMs===s.mtimeMs,'changed')
  return buffer
 }finally{await h.close()}
}
async function create(file,bytes){
 const h=await open(file,'wx',0o600)
 try{await h.writeFile(bytes);await h.sync()}finally{await h.close()}
}
const json=async file=>JSON.parse((await read(file)).toString('utf8'))
export async function latest(root,id){
 const list=(await readdir(root)).filter(x=>x.startsWith(prefix(id))&&/^\d{4}-\d\d-\d\dT\d\d-\d\d-\d\d\.\d{3}Z$/.test(x.slice(prefix(id).length))).sort().reverse()
 for(const x of list){
  const f=join(root,x)
  try{
   const m=await json(join(f,'receipt.json'))
   if(m.id!==id||x!==prefix(id)+stamp(m.scheduledAt)||!m.files.length||m.files.length>32)continue
   let valid=true
   for(const row of m.files)if(!safeName(row.name)||sha(await read(join(f,row.name),32*1024*1024))!==row.sha256){valid=false;break}
   if(valid)return {folder:x,receipt:m}
  }catch{/* newer incomplete or damaged copy cannot hide the last intact set */}
 }
}
export async function deliver(root,rule,item,receipt,events,checkpoint=()=>{}){
 requireTrue(isAbsolute(root)&&await realpath(root)===resolve(root)&&!root.startsWith('\\\\'),'unsafe')
 requireTrue(typeof rule.id==='string'&&rule.id.length>0&&rule.id.length<=256&&item.id===rule.id)
 for(const key of ['messageId','targetSessionId','scheduledAt','deliveredAt'])requireTrue(!!receipt[key]&&item[key]===receipt[key],'unconfirmed')
 requireTrue(complete(receipt,events)&&stamp(receipt.deliveredAt)&&Date.parse(receipt.deliveredAt)>=Date.parse(receipt.scheduledAt),'unconfirmed')
 const names=rule.files
 requireTrue(Array.isArray(names)&&names.length>0&&names.length<=32&&names.every(safeName)&&/\.(md|txt)$/i.test(names[0]))
 requireTrue(new Set(names.map(n=>n.toLowerCase())).size===names.length&&item.files.length===names.length)
 const folder=prefix(rule.id)+stamp(receipt.scheduledAt)
 const previous=await latest(root,rule.id)
 if(previous?.folder===folder){
  requireTrue(JSON.stringify(previous.receipt.files)===JSON.stringify(item.files.map(({name,sha256})=>({name,sha256}))),'conflict')
  return {state:'duplicate',folder}
 }
 requireTrue(!previous||previous.folder<folder,'stale')
 const files=[];let total=0
 for(const [i,name]of names.entries()){
  const row=item.files[i];requireTrue(row.name===name)
  const bytes=await read(join(root,name),32*1024*1024,Date.parse(receipt.deliveredAt))
  total+=bytes.length;requireTrue(total<=64*1024*1024)
  requireTrue(sha(bytes)===row.sha256,'changed')
  if(!i){
   const text=new TextDecoder('utf8',{fatal:true}).decode(bytes)
   requireTrue(text.includes(receipt.scheduledAt.slice(0,10))&&text.trim().length>=24&&!/DSML|<tool_call>|草稿中没有可用的报告内容|no usable report/i.test(text),'stale')
  }
  files.push({name,bytes,sha256:row.sha256})
 }
 // Publish by one non-overwriting directory rename. Newest intact UTC
 // generation wins. A late worker cannot replace a more recent generation.
 const temp=await mkdtemp(join(root,'.lx-pending-'))
 for(const f of files)await create(join(temp,f.name),f.bytes)
 await create(join(temp,'receipt.json'),JSON.stringify({id:rule.id,scheduledAt:receipt.scheduledAt,messageId:receipt.messageId,targetSessionId:receipt.targetSessionId,files:files.map(({name,sha256})=>({name,sha256}))}))
 await checkpoint()
 try{await rename(temp,join(root,folder))}
 catch(e){
  const other=await latest(root,rule.id)
  if(other?.folder===folder&&files.every((f,i)=>other.receipt.files[i]?.sha256===f.sha256&&other.receipt.files[i]?.name===f.name))return {state:'duplicate',folder}
  throw Error('conflict')
 }
 return {state:'published',folder}
}
async function processOne(ctx,root,agent,current=false){
 requireTrue(isAbsolute(root)&&!root.startsWith('\\\\')&&await realpath(root)===resolve(root),'unsafe')
 const rule=await json(join(root,'rule.json'))
 if(current){
   const recent=await latest(root,rule.id)
   return recent?{state:'latest',items:[join(root,recent.folder),...recent.receipt.files.map(f=>f.name)]}:{state:'empty'}
 }
 const schedule=ctx.get('schedule')
 if(!schedule?.history)return {state:'unavailable'}
 const page=await schedule.history({id:rule.id,limit:100})
 let item
 try{item=await json(join(root,'delivery.json'))}
 catch(e){
  // Manual selection only. Background delivery always needs a manifest.
  if(e.code!=='ENOENT'||!agent)throw e
  const recent=page.records?.[0]
  requireTrue(recent&&Array.isArray(rule.files)&&rule.files.length<=32&&rule.files.every(safeName),'invalid')
  item={...recent,id:rule.id,files:[]}
  let total=0
  for(const name of rule.files){
   const bytes=await read(join(root,name),32*1024*1024,Date.parse(recent.deliveredAt))
   total+=bytes.length;requireTrue(total<=64*1024*1024)
   item.files.push({name,sha256:sha(bytes)})
  }
 }
 const receipt=page.records?.find(v=>v.messageId===item.messageId&&v.scheduledAt===item.scheduledAt)
 requireTrue(page.id===rule.id&&receipt,'unconfirmed')
 let events
 if(agent?.session?.id===receipt.targetSessionId)events=agent.session.snapshotEvents()
 else{
   const view=await ctx.get('sessionData')?.open(receipt.targetSessionId,{mode:'read'})
   requireTrue(view,'unconfirmed')
   try{events=await view.readEvents()}finally{await view.close()}
 }
 const out=await deliver(root,rule,item,receipt,events)
 return {state:out.state,items:[join(root,out.folder)]}
}
export function install(ctx){
 const approved=process.env.LX_REPORT_HOME
 let last,working=false
 async function commit(root,agent,current){
  if(working)return {state:'busy'}
  working=true
  try{return await processOne(ctx,root,agent,current)}
  catch(e){return {state:['conflict','invalid','unsafe','changed','unconfirmed','stale'].includes(e.message)?e.message:'missing'}}
  finally{working=false}
 }
 if(approved&&isAbsolute(approved))ctx.effect(()=>{
  const timer=setInterval(async()=>{if(!working)last=await commit(approved)},60000)
  timer.unref?.()
  return ()=>clearInterval(timer)
 })
 return {async run({type,zh},agent){
   if(type==='status')return last||{state:approved?'auto':'manual'}
   const root=approved||(await pick('folder',zh?'选择报告目录':'Select report folder'))[0]
   if(!root)return {state:'cancelled'}
   return commit(root,agent,type==='current')
 }}
}
