import {install} from './feature.js'
import d from './definition.js'
export const inject=d.inject
export async function apply(ctx){
 const service=await install(ctx)
 const running=new WeakSet()
 ctx.commands.register({
   name:d.command,description:d.identity+' · '+d.title.join(' / '),input:{hint:'help'},recordInput:false,
   async handler({rawInput='',agent,signal}){
     const raw=rawInput.trim()
     if(!raw.startsWith('do '))return {kind:'success',text:d.identity+' · '+d.title[0]+' / '+d.title[1]}
     const reply=obj=>({kind:'success',text:'LX/'+JSON.stringify(obj)})
     if(!agent||running.has(agent)||signal?.aborted||raw.length>100000)return reply({state:'unavailable'})
     running.add(agent)
     try{
       const msg=JSON.parse(decodeURIComponent(raw.slice(3)))
       if(!msg||typeof msg!=='object'||(msg.type!=='status'&&!d.actions.some(([key])=>key===msg.type)))return reply({state:'declined'})
       const args={type:msg.type,zh:msg.zh===true}
       for(const [k] of d.fields||[])if(typeof msg[k]==='string')args[k]=msg[k]
       return reply(await service.run(args,agent,signal))
     }catch{return reply({state:'failed'})}finally{running.delete(agent)}
   }
 })
}
