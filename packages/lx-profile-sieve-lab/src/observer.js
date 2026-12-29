// Synthetic session, no model. This module is installed only in a new trial profile.
import {readFileSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
import {randomUUID} from 'node:crypto'
export const inject=['commands','agentPresets','agents','tools']
export function apply(ctx){
 const dir=process.env.LX_PROBE
 if(!dir||dir!==process.cwd())return
 ctx.on('agent/request',()=>{throw Error('Offline trial')})
 const collect=async()=>{
  const spec=JSON.parse(readFileSync(join(dir,'expected.json'),'utf8'))
  const h=await ctx.agents.create({sessionId:randomUUID(),meta:{cwd:dir,agentPreset:'standard'},agentOptions:{provider:'deepseek-official',model:'deepseek-flash'},setup:async c=>{await ctx.agentPresets.mount(c,'standard')}})
  try{
   const commands=ctx.commands.list(h.agent).map(c=>c.name)
   for(const item of spec){
    if(!commands.includes(item.command))return 'missing:'+item.command
    const out=await ctx.commands.execute(h.agent,'/'+item.command+' help',[],AbortSignal.timeout(12000))
    if(out?.result?.kind!=='success')return 'command:'+item.command
    if(item.expect&&!String(out.result.text).includes(item.expect))return 'output:'+item.command
   }
   return true
  }finally{await h.dispose()}
 }
 ctx.get('loader').await().then(collect).catch(()=> 'environment').then(out=>writeFileSync(join(dir,'observed.json'),JSON.stringify(out),{flag:'wx'}))
}
