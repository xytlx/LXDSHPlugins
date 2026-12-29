import { readReport, selectRows, workbench, reportStyles } from './report-view.js'

// The same audited view is emitted into each independently installable bundle.
// A panel exists only while its result is open in the issuing browser session.
export function present(def, result) {
  const raw = typeof result?.text === 'string' ? result.text : ''
  const head = raw.split('\n', 1)[0]
  const zh = /[\u3400-\u9fff]/u.test(head.split(' | ')[0])
  const frame = { zh, error: result?.kind !== 'success', content: raw }
  if (!frame.error && def.intro && head === def.identity + ' · ' + def.heading[zh ? 1 : 0])
    frame.help = true
  if (!def.reader || frame.error) return frame
  const line = /^(?:字节|Bytes) \[(\d+), (\d+)\) \/ (\d+) · (.+)$/u.exec(head)
  if (!line || !raw.startsWith(head + '\n\n')) return frame
  const [, a, b, c, task] = line
  return {
    ...frame,
    content: raw.slice(head.length + 2),
    page: {
      start: Number(a),
      end: Number(b),
      total: Number(c),
      next: task.endsWith('/lxread next'),
    },
  }
}

// An IME uses Escape to dismiss its own candidate list.
export function dismiss(event) {
  return event.key === 'Escape' && !event.defaultPrevented && !event.isComposing &&
    !event.nativeEvent?.isComposing && event.keyCode !== 229 && event.nativeEvent?.keyCode !== 229
}

export function subscribeResults(def) {
  const views = new Map()
  return {
    listen(id, update) {
      let local = views.get(id)
      if (!local) views.set(id, (local = new Set()))
      local.add(update)
      return () => {
        local.delete(update)
        if (!local.size) views.delete(id)
      }
    },
    emit(id, name, result) {
      const local = views.get(id)
      if (!local) return
      // No result inspection for unrelated commands.
      const notice = name === def.command ? present(def, result) : null
      for (const update of local) update(notice)
    },
  }
}

function client(require, def) {
  const React = require('react')
  const h = React.createElement
  const words = {
    title: def.title,
    hint: def.hint,
    intro: def.intro || def.title,
    detail: def.detail || def.title,
    run: def.action,
    close: ['Close', '关闭'],
    next: ['Next segment', '下一段'],
    end: ['End of file', '已读完'],
    stop: ['Stop', '停止'],
    busy: ['Working…', '处理中…'],
    help: ['Help', '帮助'],
    bytes: ['Bytes', '字节'],
    empty: ['Empty file', '空文件'],
    copy: def.reader ? ['Copy segment', '复制本段'] : ['Copy report', '复制报告'],
    copied: def.reader ? ['Segment copied', '本段已复制'] : ['Report copied', '报告已复制'],
    blocked: ['Copy unavailable. Select the result text to copy it.', '无法复制，请手动选取结果文字。'],
    error: ['Check input', '请检查输入'],
    failure: [
      'Cannot run this command. Check your connection and retry.',
      '命令执行失败，请检查连接并重试。',
    ],
    lang: ['Language', '语言'],
    report: ['Result', '结果'],
    unsaved: ['Preference not saved', '偏好未保存'],
  }
  const lexicon = {}
  for (const [key, value] of Object.entries(words)) {
    lexicon[key + '.en'] = value[0]
    lexicon[key + '.zh'] = value[1]
  }
  return {
    inject: ['slots', 'remote', 'remote.commands', 'locale'],
    apply(ctx) {
      const feed = subscribeResults(def)
      ctx.on('command/executed', feed.emit)
      ctx.effect(() => ctx.locale.register(def.id, { en: lexicon, zh: lexicon }))
      function Dock({ lxSession, t }) {
        const [view, setView] = React.useState(null)
        const [input, setInput] = React.useState('')
        const [busy, setBusy] = React.useState(false)
        const [notice, setNotice] = React.useState('')
        const epoch = React.useRef(0)
        const body = React.useRef(null)
        React.useEffect(() => {
          setView(null)
          setInput('')
          setBusy(false)
          const off = feed.listen(lxSession, (v) => {
            epoch.current++
            setBusy(false)
            setNotice('')
            setInput('')
            setView(v ? { ...v, session: lxSession } : null)
          })
          return () => {
            epoch.current++
            off()
          }
        }, [lxSession])
        React.useEffect(() => {
          if (body.current) body.current.scrollTop = 0
        }, [view?.page?.start, view?.content])
        if (!view || view.session !== lxSession) return null
        const { zh, page, error } = view
        const tr = (key) => t(key + (zh ? '.zh' : '.en'))
        const styleId = '[data-lx-panel="' + def.id + '"]'
        function close() {
          epoch.current++
          setBusy(false)
          setNotice('')
          setInput('')
          setView(null)
        }
        async function issue(arg) {
          const reply = await ctx.remote.commands.execute(lxSession, '/' + def.command + ' ' + arg, [])
          if (!reply.ok || !reply.value?.result) throw Error('unavailable')
          return present(def, reply.value.result)
        }
        async function act(arg) {
          if (busy) return
          const request = ++epoch.current
          setBusy(true)
          setNotice('')
          try {
            let result = await issue(arg)
            if (epoch.current !== request) return
            if (!result.error && (arg === 'en' || arg === 'zh-CN')) {
              const nextLanguage = arg === 'zh-CN'
              if (/未保存|could not be saved/iu.test(result.content))
                setNotice(t('unsaved.' + (nextLanguage ? 'zh' : 'en')))
              if (view.page) result = { ...view, zh: nextLanguage }
              else if ((!def.reader && view.error) || (!view.error && view.content.startsWith('LX') && view.content.includes('\n'))) {
                const key = def.reader || view.help ? 'help' : 'show'
                result = await issue(key)
              }
            }
            if (epoch.current === request) setView({ ...result, session: lxSession })
          } catch {
            if (epoch.current === request) setNotice(tr('failure'))
          } finally {
            if (epoch.current === request) setBusy(false)
          }
        }
        const button = (label, action, opts = {}) =>
          h(
            'button',
            {
              type: 'button',
              disabled: busy,
              onClick: action,
              ...opts,
            },
            label,
          )
        async function copyResult() {
          const key = epoch.current
          try {
            await navigator.clipboard.writeText(view.content)
            if (key === epoch.current) setNotice(tr('copied'))
          } catch {
            if (key === epoch.current) setNotice(tr('blocked'))
          }
        }
        const copy = !error && !view.help && view.content && (!def.reader || page)
          ? button(tr('copy'), copyResult)
          : null
        const range = page ? tr('bytes') + ' [' + page.start + ', ' + page.end + ') / ' + page.total : ''
        const progress = page ? (page.total ? (100 * page.end) / page.total : 100) : 0
        const label = page
          ? page.next
            ? range
            : range + ' · ' + tr('end')
          : error
            ? tr('error')
            : tr('report')
        const header = h(
          'div',
          { className: 'lx-bar' },
          h(
            'svg',
            {
              width: 24,
              height: 24,
              viewBox: '0 0 24 24',
              'aria-hidden': true,
              fill: 'none',
              stroke: 'currentColor',
              strokeWidth: 1.7,
              strokeLinejoin: 'round',
              strokeLinecap: 'round',
            },
            h('path', { d: def.path }),
          ),
          h('strong', null, tr('title')),
          h('span', { className: 'lx-spacer' }),
          h(
            'div',
            { role: 'group', 'aria-label': tr('lang'), className: 'lx-switch' },
            button('English', () => act('en'), { 'aria-pressed': !zh, lang: 'en' }),
            button('简体中文', () => act('zh-CN'), { 'aria-pressed': zh, lang: 'zh-CN' }),
          ),
          button('×', close, {
            'aria-label': tr('close'),
            title: tr('close'),
            className: 'lx-close',
            disabled: false,
          }),
        )
        const pathForm = () =>
          h(
            'form',
            {
              className: 'lx-bar',
              onSubmit: (e) => {
                e.preventDefault()
                if (input.trim() || def.allowEmpty) void act((def.verb + ' ' + input.trim()).trim())
              },
            },
            def.noInput
              ? null
              : h('input', {
                  type: 'text',
                  value: input,
                  placeholder: tr('hint'),
                  'aria-label': tr('hint'),
                  maxLength: 4096,
                  onChange: (e) => setInput(e.target.value),
                  autoComplete: 'off',
                  spellCheck: false,
                  disabled: busy,
                }),
            button(tr('run'), undefined, {
              type: 'submit',
              className: 'lx-main',
              disabled: busy || (!input.trim() && !def.allowEmpty),
            }),
            copy,
            ...(def.extra || []).map(([key, en, cn]) => button(zh ? cn : en, () => act(key), { key })),
          )
        const footer = page
          ? h(
              'div',
              { className: 'lx-bar' },
              h('span', { role: 'status', className: 'lx-position' }, label),
              h('span', { className: 'lx-spacer' }),
              copy,
              button(page.next ? tr('stop') : tr('help'), () => act(page.next ? 'stop' : 'help')),
              page.next ? button(tr('next'), () => act('next'), { className: 'lx-main' }) : null,
            )
          : pathForm()
        return h(
          'section',
          {
            'data-lx-panel': def.id,
            lang: zh ? 'zh-CN' : 'en',
            role: 'region',
            'aria-label': tr('title'),
            'aria-busy': busy,
            onKeyDown: (e) => {
              if (dismiss(e)) {
                e.preventDefault()
                e.stopPropagation()
                close()
              }
            },
          },
          h('style', null, css.replaceAll('@self', styleId)),
          header,
          page
            ? h(
                'div',
                { className: 'lx-track', 'aria-hidden': true },
                h('div', { style: { width: progress + '%' } }),
              )
            : null,
          h(
            'div',
            {
              key: page?.start,
              ref: body,
              className: 'lx-data' + (error ? ' lx-warning' : '') + (view.help ? ' lx-intro' : ''),
              'aria-live': page ? 'off' : 'polite',
              tabIndex: 0,
              dir: 'auto',
              role: error ? 'alert' : 'region',
              'aria-label': tr('report'),
            },
            view.help
              ? h(
                  React.Fragment,
                  null,
                  h('div', null, tr('intro')),
                  h('div', { className: 'lx-detail' }, tr('detail')),
                )
              : view.content || (page ? tr('empty') : tr('report')),
          ),
          notice || busy ? h('div', { role: 'status' }, notice || tr('busy')) : null,
          footer,
        )
      }
      ctx.slots.inject('conversation.input.dock', () =>
        ctx.slots.register(
          {
            name: 'conversation.input.dock',
            id: def.id,
            order: 22,
            locale: def.id,
            inject: (sessionId) => ({ lxSession: sessionId }),
          },
          Dock,
        ),
      )
    },
  }
}

const css = [
  '@self{box-sizing:border-box;width:100%;min-width:0;text-align:left;margin:0 0 10px;padding:12px 14px;display:flex;flex-direction:column;gap:10px;border:1px solid color-mix(in srgb,currentColor 19%,transparent);border-radius:16px;color-scheme:light dark;background:light-dark(#ffffff,#101d28);font-size:14px;color:light-dark(#112431,#effaff);line-height:1.5;font-variant-numeric:tabular-nums}',
  '@self *{box-sizing:border-box}',
  '@self .lx-bar,@self .lx-switch{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin:0}',
  '@self .lx-switch{gap:0;background:color-mix(in srgb,currentColor 6%,transparent);padding:2px;border-radius:9px}',
  '@self .lx-spacer{flex:1}',
  '@self strong{font-weight:650;font-size:15px}',
  '@self .lx-data{user-select:text;cursor:text;white-space:pre-wrap;overflow-wrap:anywhere;overflow:auto;max-height:clamp(90px,24vh,280px);padding:10px 12px;border-radius:8px;background:color-mix(in srgb,currentColor 4.6%,transparent);font:13px/1.62 ui-monospace,Consolas,monospace;overscroll-behavior:contain}',
  '@self .lx-data.lx-intro{font:inherit;background:none;padding:1px 0 3px}',
  '@self .lx-detail{font-size:13px;margin-top:4px;opacity:.86}',
  '@self .lx-warning{border-inline-start:3px solid light-dark(#65428b,#c3adff)}',
  '@self .lx-track{height:4px;border-radius:4px;background:color-mix(in srgb,currentColor 9%,transparent);overflow:hidden}',
  '@self .lx-track>div{height:100%;background:#199777}',
  '@self input,@self button{min-height:34px;color:inherit;font:inherit;line-height:1.4;padding:6px 11px;background:transparent;border:1px solid color-mix(in srgb,currentColor 22%,transparent);border-radius:8px}',
  '@self input{min-width:90px;flex:1 1 180px}',
  '@self input::placeholder{opacity:.8;color:inherit}',
  '@self button{cursor:pointer;white-space:nowrap;font-size:13px;font-weight:550}',
  '@self button[aria-pressed]{border:none;min-height:28px;padding:4px 9px;border-radius:7px;font-size:12px}',
  '@self button[aria-pressed=true]{background:color-mix(in srgb,currentColor 13%,transparent);font-weight:700}',
  '@self .lx-main{background:#146750;border-color:#146750;color:white}',
  '@self .lx-close{border:none;font:22px/1 system-ui;padding:3px 8px}',
  '@self button:hover:enabled{box-shadow:inset 0 0 0 1px currentColor}',
  '@self button:disabled{opacity:.68;cursor:default}',
  '@self button.lx-main:disabled{opacity:1;background:#526c65;border-color:#526c65}',
  '@self :focus-visible{outline:2px solid currentColor;outline-offset:2px}',
  '@self button.lx-main:focus-visible{outline-color:#209a80}',
].join('\n')

// Inspector for the second series. The original reader and v0.1 packages
// continue to use their first client, including its page navigation.
function inspector(require,def) {
 const React=require('react')
 const h=React.createElement
 const labels={
  title:def.title, hint:def.hint, intro:def.intro, detail:def.detail,run:def.action,
  copy:['Copy report','复制报告'],copied:['Report copied','报告已复制'],
  blocked:['Copy unavailable. Select the result text to copy it.','无法复制，请手动选取结果文字。'],
  unsaved:['Preference not saved','偏好未保存'],busy:['Working…','处理中…'],help:['Help','帮助'],
  back:['Back to result','返回结果'],close:['Close','关闭'],lang:['Language','语言'],
  report:['Check result','检查结果'],failed:['Check the connection and try again.','请检查连接后重试。'],
  example:['Try example','填入示例'],edit:['Correct the input and try again.','请核对输入后重试。']
 }
 const dict={}
 for(const [k,v] of Object.entries(labels)){
  dict[k+'.en']=v[0]
  dict[k+'.zh']=v[1]
 }
 return {
  inject:['slots','remote','remote.commands','locale'],
  apply(ctx){
   const feed=subscribeResults(def)
   ctx.on('command/executed',feed.emit)
   ctx.effect(()=>ctx.locale.register(def.id,{en:dict,zh:dict}))
   function Dock({lxSession,t}){
    const [view,show]=React.useState(null),[input,fill]=React.useState(''),[help,toggle]=React.useState(false)
    const [notice,announce]=React.useState(''),[busy,lock]=React.useState(false)
    const generation=React.useRef(0),body=React.useRef(null),field=React.useRef(null),position=React.useRef(0)
    function reset(data){
     generation.current++
     fill('');toggle(false);announce('');lock(false);position.current=0
     show(data?{...data,session:lxSession}:null)
    }
    React.useEffect(()=>{
     reset(null)
     const off=feed.listen(lxSession,reset)
     return ()=>{generation.current++;off()}
    },[lxSession])
    React.useEffect(()=>{
     if(body.current)body.current.scrollTop=help?0:position.current
    },[view,help])
    if(!view||view.session!==lxSession)return null
    const {zh,content,error}=view
    const tr=k=>t(k+(zh?'.zh':'.en'))
    const learn=help||view.help
    const selector='[data-lx-panel="'+def.id+'"]'
    const btn=(name,click,opts={})=>h('button',{type:'button',onClick:click,disabled:busy,...opts},name)
    async function issue(command){
     const out=await ctx.remote.commands.execute(lxSession,'/'+def.command+' '+command,[])
     if(!out.ok||!out.value?.result)throw Error('unavailable')
     return present(def,out.value.result)
    }
    async function run(command,language){
     if(busy)return
     const key=++generation.current
     lock(true);announce('')
     if(!help)position.current=language?(body.current?.scrollTop||0):0
     try{
      let next=await issue(command)
      if(key!==generation.current)return
      if(language&&!next.error){
       if(/未保存|could not be saved/iu.test(next.content))announce(t('unsaved.'+(command==='zh-CN'?'zh':'en')))
       next=await issue(view.help?'help':'show')
      }
      if(key!==generation.current)return
      show({...next,session:lxSession})
      if(!language)toggle(false)
     }catch{
      if(key===generation.current)announce(tr('failed'))
     }finally{
      if(key===generation.current)lock(false)
     }
    }
    async function copy(){
     const key=generation.current
     try{
      await navigator.clipboard.writeText(content)
      if(generation.current===key)announce(tr('copied'))
     }catch{
      if(generation.current===key)announce(tr('blocked'))
     }
    }
    const disabled=busy||(!input.trim()&&!def.allowEmpty)
    const [head,...lines]=content.split('\n')
    const label=head.startsWith(def.identity+' · ')?head.slice(def.identity.length+3):head
    return h('section',{
     'data-lx-panel':def.id,lang:zh?'zh-CN':'en',role:'region','aria-label':tr('title'),'aria-busy':busy,
     onKeyDown:e=>{if(dismiss(e)){e.preventDefault();e.stopPropagation();reset(null)}}},
     h('style',null,css.replaceAll('@self',selector)),
     h('div',{className:'lx-bar'},
      h('svg',{width:26,height:26,viewBox:'0 0 24 24','aria-hidden':true,fill:'none',stroke:'currentColor',strokeWidth:1.7,strokeLinejoin:'round',strokeLinecap:'round'},h('path',{d:def.path})),
      h('strong',null,tr('title')),
      h('span',{className:'lx-code'},'/'+def.command),
      h('span',{className:'lx-spacer'}),
      h('div',{role:'group','aria-label':tr('lang'),className:'lx-switch'},
        btn('English',()=>run('en',true),{'aria-pressed':!zh,lang:'en'}),
        btn('简体中文',()=>run('zh-CN',true),{'aria-pressed':zh,lang:'zh-CN'})),
      btn('×',()=>reset(null),{'aria-label':tr('close'),title:tr('close'),className:'lx-close',disabled:false})),
     h('div',{ref:body,className:'lx-data'+(learn?' lx-intro':error?' lx-warning':''),
       role:error&&!learn?'alert':'region','aria-label':tr('report'),'aria-live':'polite',tabIndex:0},
       learn?h(React.Fragment,null,h('div',null,tr('intro')),h('div',{className:'lx-detail'},tr('detail'))):
       h(React.Fragment,null,h('div',{className:'lx-head'},label),
        ...lines.map((row,i)=>h('div',{className:'lx-line',dir:'auto',key:i},row)))),
     h('form',{className:'lx-bar',onSubmit:e=>{e.preventDefault();if(!disabled)void run((def.verb+' '+input.trim()).trim(),false)}},
       def.noInput?null:h('input',{type:'text',placeholder:tr('hint'),'aria-label':tr('hint'),maxLength:4096,autoComplete:'off',spellCheck:false,disabled:busy,value:input,ref:field,onChange:e=>fill(e.target.value)}),
       btn(tr('run'),undefined,{type:'submit',disabled,className:'lx-main'}),
       learn&&def.example?btn(tr('example'),()=>{fill(def.example);field.current?.focus()}):null,
       !learn&&!error?btn(tr('copy'),copy):null,
       !view.help?btn(tr(help?'back':'help'),()=>{if(!help)position.current=body.current?.scrollTop||0;toggle(!help);announce('')}):null,
       notice||busy?h('span',{role:'status',className:'lx-status'},busy?tr('busy'):notice):null
     )
    )
   }
   ctx.slots.inject('conversation.input.dock',()=>ctx.slots.register({
    name:'conversation.input.dock',id:def.id,locale:def.id,order:22,inject:sessionId=>({lxSession:sessionId})
   },Dock))
  }
 }
}
const inspectionStyles=[
 '@self .lx-code{font:12px/1.6 ui-monospace,Consolas,monospace;opacity:.84;margin-inline-start:3px}',
 '@self .lx-head{font:600 14px/1.5 system-ui,sans-serif;padding-bottom:4px}',
 '@self .lx-line{line-height:1.55;padding:3px 0}',
 '@self .lx-line+.lx-line{border-top:1px solid color-mix(in srgb,currentColor 9%,transparent)}',
 '@self .lx-data{max-height:clamp(112px,28vh,320px);scrollbar-gutter:stable}',
 '@self .lx-status{font-size:13px;overflow-wrap:anywhere}',
 '@self svg{flex:none}',
 '@self .lx-intro{font-size:14px;line-height:1.55}'
].join('\n')

export function artifact(def) {
  const modern = def.version === "0.2.0"
  const current = def.version === "0.4.0"
  const code = current ? [present, subscribeResults, dismiss, readReport, selectRows, workbench]
    : [present, subscribeResults, dismiss, modern ? inspector : client]
  const functions = code
    .map((fn) => fn.toString().replaceAll('\r\n', '\n'))
    .join('\n\n')
  return (
    '// Generated by node tooling/build.js. Edit tooling/web-dock.js instead.\nwindow.__ModuleLoader__.load({\n  id: ' +
    JSON.stringify(def.id) +
    ',\n  factory(require) {\n' +
    '    const css = ' +
    JSON.stringify(current ? [css, inspectionStyles, reportStyles].join("\n") : modern ? css + "\n" + inspectionStyles : css) +
    '\n' +
    functions
      .split('\n')
      .map((s) => (s ? '    ' + s : ''))
      .join('\n') +
    '\n    return ' + (current ? "workbench" : modern ? "inspector" : "client") + "(require, " +
    JSON.stringify(def) +
    ')\n  }\n})\n'
  )
}
