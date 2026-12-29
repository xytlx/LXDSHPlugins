import {spawn} from 'node:child_process'
import {createHash} from 'node:crypto'
import {mkdtemp,mkdir,readFile,writeFile,realpath,stat,rm} from 'node:fs/promises'
import {join,resolve,dirname,isAbsolute,delimiter} from 'node:path'
import {tmpdir} from 'node:os'
import {pathToFileURL} from 'node:url'
import {gzipSync} from 'node:zlib'
import {setTimeout as sleep} from 'node:timers/promises'
const digest=bytes=>createHash('sha256').update(bytes).digest('hex')
const check=ok=>{if(!ok)throw Error('invalid plan')}
async function verified(asset){
 check(isAbsolute(asset.file)&&resolve(asset.file)===await realpath(asset.file)&&(await stat(asset.file)).size<=64*1024*1024)
 const data=await readFile(asset.file)
 check(digest(data)===asset.sha256)
 return data
}
// Minimal ustar with fixed names and no executable entries.
async function fixture(){
 const name='lx-trial-observer',buffers=[]
 for(const [file,value]of [
  ['package.json',JSON.stringify({name,version:'1.0.0',type:'module',main:'index.js',dsh:{bundle:{patch:'./cordis.patch.yml'}}})],
  ['cordis.patch.yml','- insert:\n    - id: '+name+'\n      name: '+name+'\n'],
  ['index.js',await readFile(new URL('./observer.js',import.meta.url),'utf8')]]){
  const data=Buffer.from(value), h=Buffer.alloc(512)
  h.write('package/'+file);h.write('0000644',100);h.write('0000000',108);h.write('0000000',116)
  h.write(data.length.toString(8).padStart(11,'0'),124);h.write('00000000000',136)
  h.fill(32,148,156);h[156]=48;h.write('ustar',257);h.write('00',263)
  h.write(h.reduce((a,b)=>a+b,0).toString(8).padStart(6,'0')+'\0 ',148)
  buffers.push(h,data,Buffer.alloc((512-data.length%512)%512))
 }
 return gzipSync(Buffer.concat([...buffers,Buffer.alloc(1024)]))
}
function execute(cli,args,env,cwd,wait){
 return new Promise((resolveCall,reject)=>{
  const child=spawn(process.execPath,[cli,...args],{env,cwd,windowsHide:true,stdio:'ignore'})
  let observation,complete=false,timeout=false
  const timer=setTimeout(()=>{timeout=true;child.kill()},120000)
  child.on('error',reject)
  child.on('close',code=>{
   clearTimeout(timer);complete=true
   resolveCall(timeout?'timeout':wait?observation??'environment':code===0?true:'environment')
  })
  if(wait)void (async()=>{
   while(!complete){
    await sleep(120)
    try{
     const result=JSON.parse(await readFile(join(cwd,'observed.json'),'utf8'))
     if(result===true||typeof result==='string'){
      observation=result
      if(!complete)child.kill()
      return
     }
    }catch{}
   }
  })()
 })
}
export async function attempt(plan,stage,names){
 const dir=await mkdtemp(join(tmpdir(),'lx-trial-'))
 try{
  const runtime=stage==='base'?plan.base:plan.target
  await verified(runtime)
  check(runtime.file.endsWith('bin.js'))
  const cwd=join(dir,'workspace');await mkdir(cwd)
  const env={CI:'true',DSH_TELEMETRY_DISABLED:'1',NPM_CONFIG_IGNORE_SCRIPTS:'true',NPM_CONFIG_OFFLINE:'true',GIT_TERMINAL_PROMPT:'0',GIT_CONFIG_NOSYSTEM:'1',PNPM_DISABLE_SELF_UPDATE_CHECK:'true',LX_PROBE:cwd}
  for(const k of ['SystemRoot','WINDIR','ComSpec','PATHEXT','SystemDrive','PROGRAMFILES','NUMBER_OF_PROCESSORS','PROCESSOR_ARCHITECTURE'])if(process.env[k])env[k]=process.env[k]
  env.PATH=[dirname(process.execPath),resolve(dirname(runtime.file),'../../../.bin'),process.env.PATH].join(delimiter)
  for(const key of ['HOME','USERPROFILE','LOCALAPPDATA','APPDATA','TMP','TEMP','TMPDIR','DSH_HOME','DSH_AGENTS_HOME','PNPM_HOME','XDG_CACHE_HOME','XDG_CONFIG_HOME','XDG_DATA_HOME']){
   env[key]=join(dir,key);await mkdir(env[key])
  }
  env.NPM_CONFIG_USERCONFIG=join(dir,'trial.npmrc');await writeFile(env.NPM_CONFIG_USERCONFIG,'')
  const invoke=(args,watch=false)=>execute(runtime.file,args,env,cwd,watch)
  const start=['--profile','web']
  if(await invoke([...start,'--dump-config'])!==true)return 'environment'
  const archives=[],expect=[]
  const probe=join(dir,'lx-trial-observer-1.0.0.tgz')
  await writeFile(probe,await fixture());archives.push(probe)
  for(const key of names){
   const item=plan.packages.find(x=>x.name===key)
   const file=join(dir,item.name+'.tgz')
   await writeFile(file,await verified(item[stage]||item.target),{flag:'wx'})
   archives.push(file)
   expect.push({command:item.command,expect:item.expect})
  }
  await writeFile(join(cwd,'expected.json'),JSON.stringify(expect))
  for(let i=0;i<archives.length;i+=20){
   if(await invoke(['plugin',...start,'add','-w','--offline','--ignore-scripts',...archives.slice(i,i+20)])!==true)return 'environment'
  }
  const web=[...start,'--no-open','--host','127.0.0.1','--port','0']
  const outcome=await invoke(web,true)
  if(outcome===true&&stage==='repair'){
   const {unlink}=await import('node:fs/promises')
   await unlink(join(cwd,'observed.json'))
   return await invoke(web,true)
  }
  return outcome
 }finally{await rm(dir,{force:true,recursive:true,maxRetries:6,retryDelay:200})}
}
export async function start(file,hash,diagnose){
 check(isAbsolute(file)&&(await stat(file)).size<1048576)
 const raw=await readFile(file)
 check(digest(raw)===hash)
 const plan=JSON.parse(raw)
 for(const item of plan.packages){
  check(/^[a-z][a-z0-9-]{1,70}$/.test(item.name)&&/^[a-z][a-z0-9_-]{1,60}$/.test(item.command))
 }
 const names=plan.packages.map(x=>x.name)
 const depends=Object.fromEntries(plan.packages.map(x=>[x.name,x.requires||[]]))
 const report=await diagnose(names,(stage,selected)=>attempt(plan,stage,selected),{depends,repair:plan.packages.some(p=>p.repair&&p.repair.sha256!==p.target.sha256)})
 const result={...report,planDigest:hash,time:new Date().toISOString()}
 await writeFile(file+'.'+Date.now()+'.results.json',JSON.stringify(result,null,2),{flag:'wx',mode:0o600})
 return result
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const {diagnose}=await import('./feature.js')
 try{const result=await start(resolve(process.argv[2]),process.argv[3],diagnose);console.log(result.state,result.minimal||[])}
 catch{console.error('Check paths, file digests and runtime.');process.exitCode=1}
}
