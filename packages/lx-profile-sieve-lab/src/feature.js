import {pick} from './choose.js'
import {readFile,stat} from 'node:fs/promises'
export async function diagnose(all,probe,{depends={},budget=160,repair=true}={}){
 if(!all.length||all.length>125||new Set(all).size!==all.length)throw Error('selection')
 const trials=[], memo=new Map()
 const finish=(state,extra={})=>({state,trials,...extra})
 function valid(items){
  return items.every(x=>(depends[x]||[]).every(d=>items.includes(d)))
 }
 async function test(phase,items,again=false){
  if(!valid(items))return 'dependency'
  const key=JSON.stringify([phase,items])
  if(!again&&memo.has(key))return memo.get(key)
  if(trials.length>=budget)throw Error('budget')
  const outcome=await probe(phase,items)
  trials.push({phase,items,outcome})
  if(memo.has(key)&&outcome!==memo.get(key))throw Error('unstable')
  memo.set(key,outcome)
  return outcome
 }
 try{
  if(await test('base',all)!==true)return finish('baseline')
  const reason=await test('target',all)
  if(reason===true)return finish('healthy')
  if(!reason||['timeout','environment','dependency'].includes(reason))return finish('inconclusive')
  await test('target',all,true);await test('target',all,true)
  let active=all.slice(),n=2
  while(active.length>1){
    const stride=Math.ceil(active.length/n);let narrowed=false
    const groups=[]
    for(let i=0;i<active.length;i+=stride)groups.push(active.slice(i,i+stride))
    for(const part of [...groups,...groups.map(a=>active.filter(x=>!a.includes(x)))]){
      if(!part.length||part.length>=active.length)continue
      if(await test('target',part)===reason){active=part;n=2;narrowed=true;break}
    }
    if(!narrowed){if(n>=active.length)break;n=Math.min(active.length,n*2)}
  }
  await test('target',active,true);await test('target',active,true)
  for(const name of active){
   const others=active.filter(x=>x!==name)
   if(await test('target',others,true)!==true)return finish('inconclusive',{suspects:active})
  }
  let orderSensitive=false
  for(let i=1;i<active.length;i++){
   const next=active.slice();[next[i-1],next[i]]=[next[i],next[i-1]]
   if(await test('target',next)===true){orderSensitive=true;break}
  }
  const outcome={minimal:active,orderSensitive,reason}
  if(!repair)return finish('isolated',outcome)
  for(let i=0;i<3;i++)if(await test('repair',all,true)!==true)return finish('isolated',outcome)
  return finish('repaired',outcome)
 }catch(e){
   if(e.message==='unstable'||e.message==='budget')return finish(e.message)
   throw e
 }
}
const summarize=report=>{
 const valid=['baseline','healthy','inconclusive','unstable','budget','isolated','repaired']
 if(!valid.includes(report.state)||!Array.isArray(report.trials))throw Error()
 return {state:report.state,items:[...(report.minimal||report.suspects||[]).slice(0,125),...(report.orderSensitive?['ordered']:[])],text:report.trials.length+' ×'}
}
export function install(){
 let pending,finished
 const configured=!!(process.env.LX_TRIAL_PLAN&&process.env.LX_TRIAL_SHA256)
 return {async run({type,zh}){
   if(type==='open'){
    const [p]=await pick('file',zh?'选择试验结果':'Select trial results','JSON|*.json')
    if(!p)return {state:'cancelled'}
    if((await stat(p)).size>4e6)throw Error()
    return summarize(JSON.parse(await readFile(p,'utf8')))
   }
   if(type==='run'&&!pending){
    if(!configured)return {state:'setup'}
    const {start}=await import('./trial.js')
    finished=undefined
    pending=start(process.env.LX_TRIAL_PLAN,process.env.LX_TRIAL_SHA256,diagnose).then(result=>{finished=summarize(result)}).catch(()=>{finished={state:'failed'}}).finally(()=>{pending=undefined})
   }
   return pending?{state:'running'}:finished||{state:configured?'ready':'setup'}
 }}
}
