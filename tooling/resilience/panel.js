function extension(require,def){
 const R=require('react'), h=R.createElement
 return {inject:['slots','remote','remote.commands','locale'],apply(ctx){
  const listeners=new Set()
  ctx.on('command/executed',(id,cmd,result)=>{for(const fn of listeners)fn(id,cmd,result)})
  ctx.effect(()=>ctx.locale.register(def.id,{en:{title:def.title[0]},zh:{title:def.title[1]}}))
  function Dock({sid}){
   const [visible,set]=R.useState(false)
   R.useEffect(()=>{
    set(false)
    const fn=(session,cmd,result)=>{
     if(session!==sid) return
     const open=result?.text?.startsWith(def.identity+' · ')
     if(cmd!==def.command)set(false)
     else if(open)set(true)
    }
    listeners.add(fn);return ()=>listeners.delete(fn)
   },[sid])
   return visible?h(Panel,{key:sid,sid,close:()=>set(false)}):null
  }
  function Panel({sid,close}){
   const ref=R.useRef(null)
   R.useEffect(()=>{
     const box=ref.current
     box.showModal()
     return ()=>box.close()
   },[])
   const key=def.id+'.language'
   const [lang,language]=R.useState(()=>{try{return Number(localStorage.getItem(key)==='zh-CN')}catch{return 0}})
   const [data,change]=R.useState({}),[result,show]=R.useState({}),[busy,lock]=R.useState(false)
   const t=pair=>pair?.[lang]||'', cn=lang===1
   const run=async type=>{
    if(busy)return
    lock(true)
    try{
     const message=JSON.stringify({type,...data,zh:cn})
     const res=await ctx.remote.commands.execute(sid,'/'+def.command+' do '+encodeURIComponent(message),[])
     const txt=res?.value?.result?.text
     if(!res?.ok || !txt?.startsWith('LX/'))throw Error()
     const output=JSON.parse(txt.slice(3))
     show(output)
     if(output.fields)change(d=>({...d,...output.fields}))
    }catch{show({state:'failed'})}finally{lock(false)}
   }
   R.useEffect(()=>{void run('status')},[])
   const b=(label,fn,props={})=>h('button',{type:'button',onClick:fn,...props},label)
   const selectable=result.pick
   return h('dialog',{ref,onCancel:close,'aria-label':t(def.title),'data-window':def.id,style:{margin:'auto',padding:0,width:'min(760px,94vw)',maxHeight:'80vh',border:0,borderRadius:'14px',overflow:'hidden'}},h('section',{'data-lx5':def.id,'aria-label':t(def.title),lang:cn?'zh-CN':'en'},
    h('style',null,def.css),
    h('div',{className:'heading'},h('strong',null,t(def.title)),
      ...['English','简体中文'].map((s,i)=>b(s,()=>{language(i);try{localStorage.setItem(key,i?'zh-CN':'en')}catch{}},{key:s,'aria-pressed':i===lang})),
      b('×',close,{'aria-label':cn?'关闭':'Close'})),
    h('div',{className:'body'},
      ...(def.fields||[]).map(([k,en,zh])=>h('label',{key:k},cn?zh:en,h(k==='value'?'textarea':'input',{value:data[k]||'',maxLength:8192,disabled:busy,onChange:e=>{change({...data,[k]:e.target.value});if(!selectable)show({})},spellCheck:false}))),
      h('div',{className:'actions'},...def.actions.map(([k,en,zh],i)=>b(cn?zh:en,()=>run(k),{key:k,className:i?'':'main',disabled:busy}))),
      h('div',{className:'result',role:'status'},busy?(cn?'处理中…':'Working…'):t(def.states[result.state])),
      !busy&&result.items?.length>0&&h('ol',null,...result.items.slice(0,64).map((x,i)=>h('li',{key:i},def.states[x]&&Array.isArray(def.states[x])?t(def.states[x]):String(x)))),
      !busy&&result.text&&h('pre',null,result.text)
    )))
  }
  ctx.slots.inject('conversation.input.dock',()=>ctx.slots.register({name:'conversation.input.dock',id:def.id,locale:def.id,order:22,inject:sid=>({sid})},Dock))
 }}
}
