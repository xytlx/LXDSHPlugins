import {isDeepStrictEqual as equal} from 'node:util'
import {zstdDecompressSync} from 'node:zlib'
import {mkdir,mkdtemp,writeFile,open,lstat,realpath} from 'node:fs/promises'
import {join,resolve,isAbsolute} from 'node:path'
import {pick} from './choose.js'
const limit=64*1024*1024
const must=(ok,code='invalid')=>{if(!ok)throw Error(code)}
// DSH writes one compact JSON value per record. Require its round trip
// to retain the complete representation, including object keys and numbers.
function record(line){
 const value=JSON.parse(line)
 must(JSON.stringify(value)===line,'invalid')
 return value
}
export function merge(files){
 must(files.length>=2 && files.length<=12)
 let header,spent=0,rows=new Map()
 const pieces=files.map(bytes=>{
  must(bytes.length>4&&bytes.length<=limit,'size')
  if(bytes.readUInt32LE(0)===0xfd2fb528)bytes=zstdDecompressSync(bytes,{maxOutputLength:limit})
  spent+=bytes.length;must(spent<=limit,'size')
  const text=new TextDecoder('utf-8',{fatal:true}).decode(bytes)
  must(text.endsWith('\n'),'torn')
  const lines=text.trimEnd().split(/\r?\n/)
  must(lines.length>1&&lines.length<=200001,'size')
  const head=record(lines[0])
  must(head.type==='session' && head.version===4 && /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(head.id) &&
    head.isSeeded===false && head.delegationDepth===0 && !head.forkSource && !head.parent && !head.parentSessionId,'header')
  if(header)must(equal(header,head),'identity')
  header=head
  const seqs=[]
  for(const line of lines.slice(1)){
   const e=record(line)
   must(Number.isSafeInteger(e.seq)&&e.seq>=0&&e.seq<200000&&typeof e.type==='string'&&e.data)
   must(!seqs.length||seqs.at(-1)<e.seq,'order')
   seqs.push(e.seq)
   if(rows.has(e.seq))must(equal(rows.get(e.seq).e,e),'conflict')
   else rows.set(e.seq,{e,line})
  }
  return {head:lines[0],seqs}
 }).sort((a,b)=>a.seqs[0]-b.seqs[0])
 const known=new Set(pieces.shift().seqs)
 // Every extra copy must connect through matching records, not a guessed sequence.
 while(pieces.length){
  const idx=pieces.findIndex(p=>p.seqs.filter(n=>known.has(n)).length>=2)
  must(idx!==-1,'gap')
  for(const n of pieces.splice(idx,1)[0].seqs)known.add(n)
 }
 const lines=[JSON.stringify(header)]
 let turn=null,step=null
 for(let i=0;i<rows.size;i++){
  const r=rows.get(i);must(r,'gap')
  const {type,data}=r.e
  if(['turn/start','turn/end','step/start','step/end'].includes(type))must(Number.isSafeInteger(data.turn)&&data.turn>=0,'order')
  if(type==='step/start'||type==='step/end')must(Number.isSafeInteger(data.step)&&data.step>=0&&turn!==null,'order')
  if(type==='turn/start'){must(turn===null,'order');turn=data.turn}
  if(type==='step/start'){must(turn===data.turn&&step===null,'order');step=data.step}
  if(type==='step/end'){must(turn===data.turn&&step===data.step,'order');step=null}
  if(type==='turn/end'){must(turn===data.turn&&step===null,'order');turn=null}
  lines.push(r.line)
 }
 must(turn===null&&step===null,'torn')
 return {id:header.id,count:rows.size,bytes:Buffer.from(lines.join('\n')+'\n')}
}
async function copy(file){
 must(isAbsolute(file)&&!file.startsWith('\\\\')&&!(await lstat(file)).isSymbolicLink()&&await realpath(file)===resolve(file))
 const h=await open(file,'r')
 try{
  const s=await h.stat();must(s.isFile()&&s.size<=limit,'size')
  const data=Buffer.alloc(s.size);let n=0
  while(n<s.size){const {bytesRead}=await h.read(data,n,s.size-n,n);must(bytesRead);n+=bytesRead}
  const end=await h.stat();must(end.size===s.size&&s.mtimeMs===end.mtimeMs,'changed')
  return data
 }finally{await h.close()}
}
export async function recover(paths,output,loader=verify){
 must(paths.length>=2&&paths.length<=12&&new Set(paths).size===paths.length)
 const parts=[];let total=0
 for(const p of paths){const buf=await copy(p);total+=buf.length;must(total<=limit,'size');parts.push(buf)}
 const merged=merge(parts)
 must(isAbsolute(output)&&!output.startsWith('\\\\')&&await realpath(output)===resolve(output))
 const dir=await mkdtemp(join(output,'LX-recovery-'))
 const root=join(dir,'sessions'),folder=join(root,'_no-cwd',merged.id)
 await mkdir(folder,{recursive:true})
 const file=join(folder,'session.v4.jsonl')
 await writeFile(file,merged.bytes,{flag:'wx',mode:0o600})
 try{await loader(root,merged)}catch{return {state:'unverified',items:[dir]}}
 return {state:'validated',items:[String(merged.count),dir]}
}
export async function verify(root,merged){
 const {Context}=await import('@deepseek-ai/cordis')
 const {JsonlSessionPersistence}=await import('@deepseek-ai/dsh-session-persistence-jsonl')
 const ctx=new Context()
 try{
  const backend=new JsonlSessionPersistence(ctx,{root,compression:'none'})
  const handle=await backend.open(merged.id,'read')
  try{
   const actual=await handle.read()
   const expected=merged.bytes.toString('utf8').trimEnd().split('\n').slice(1).map(s=>JSON.parse(s))
   must(equal(actual.events,expected))
  }finally{await handle.close()}
 }finally{await ctx.dispose?.()}
}
export function install(){
 return {async run({type,zh}){
  if(type==='status')return {state:'ready'}
  const files=await pick('multi',zh?'选择同一会话的多个副本':'Select copies of one session','DSH|*.jsonl;*.zstd;*.zst')
  if(!files.length)return {state:'cancelled'}
  if(files.length<2||files.length>12)return {state:'choose'}
  const [out]=await pick('folder',zh?'选择恢复副本的保存位置':'Select destination for a new recovery folder')
  if(!out)return {state:'cancelled'}
  try{return await recover(files,out)}catch(e){
   return {state:['identity','order','conflict','gap','size','header','torn','changed'].includes(e.message)?e.message:'invalid'}
  }
 }}
}
