import { CheckError, display, report } from './kit.js'

// Only keep one short-lived report per live agent for bilingual redisplay.
// Opening the panel or switching languages must never repeat a file operation.
export function createUserCommand(d, languageStore, perform) {
  const reports = new WeakMap(),
    active = new WeakSet()
  let lang = 0,
    init
  const load = () => {
    try {
      lang = languageStore?.read() === 'zh-CN' ? 1 : 0
    } catch {
      /* English */
    }
  }
  if (!languageStore?.ready) load()
  const format = (r, fail = false) => ({
    kind: fail ? 'error' : 'success',
    text: d.identity + ' · ' + display(r, lang),
  })
  const fail = (en, zh) => format(report([en, zh]), true)
  const help = () =>
    format(
      report(d.heading, [
        d.intro,
        d.detail,
        [
          '/' + d.command + ' ' + d.verb + (d.noInput ? '' : ' ' + d.hint[0]),
          '/' + d.command + ' ' + d.verb + (d.noInput ? '' : ' ' + d.hint[1]),
        ],
        [
          'English  /' + d.command + ' en    ·    简体中文  /' + d.command + ' zh-CN',
          'English  /' + d.command + ' en    ·    简体中文  /' + d.command + ' zh-CN',
        ],
      ]),
    )
  return async function execute({ rawInput = '', agent, signal }) {
    if (languageStore?.ready) {
      init ??= Promise.resolve()
        .then(() => languageStore.ready())
        .then(load)
        .catch(() => {})
      await init
    }
    const raw = rawInput.trim()
    if (!raw || raw === 'help') return help()
    if (raw === 'en' || raw === 'zh-CN') {
      lang = raw === 'en' ? 0 : 1
      let saved = false
      try {
        saved = await languageStore?.write(raw)
      } catch {
        /* preference applies until unload */
      }
      const message = saved
        ? ['English selected.', '已选择简体中文。']
        : ['English selected. Preference could not be saved.', '已选择简体中文。偏好未保存。']
      return format(report(message, [d.intro]))
    }
    if (!agent) return fail('Open a project session first.', '请先打开一个项目会话。')
    const rememberFailure = (en, zh) => {
      const message = report([en, zh])
      reports.set(agent, { report: message, error: true, until: Date.now() + 600000 })
      return format(message, true)
    }
    if (raw === 'show') {
      const cached = reports.get(agent)
      return cached && Date.now() < cached.until ? format(cached.report, cached.error) : help()
    }
    const [, op, arg = ''] = /^([a-z]+)(?:[ \t]+(.+))?$/u.exec(raw) || []
    const extra = d.extra?.some(([key]) => key === op)
    if (
      raw.length > 4192 ||
      /[\r\n\u0000]/u.test(raw) ||
      (!extra && op !== d.verb) ||
      (extra && arg) ||
      (!extra && ((!arg && !d.allowEmpty) || (arg && d.noInput)))
    )
      return rememberFailure(
        'Use /' + d.command + ' help to check the arguments.',
        '参数有误，请输入 /' + d.command + ' help 查看用法。',
      )
    if (active.has(agent)) return fail('Wait for the previous check.', '请等待上次检查结束。')
    active.add(agent)
    reports.delete(agent)
    try {
      signal.throwIfAborted()
      const result = await perform({ op, arg, agent, signal })
      signal.throwIfAborted()
      reports.set(agent, { report: result, until: Date.now() + 600000 })
      return format(result)
    } catch (e) {
      if (signal.aborted)
        return rememberFailure('Cancelled. Retry when ready.', '操作已取消，需要时请重试。')
      if (e instanceof CheckError) return rememberFailure(...e.copy)
      return rememberFailure(
        'Unable to check. Verify the input, access and available services.',
        '无法检查。请核对输入、权限和当前服务。',
      )
    } finally {
      active.delete(agent)
    }
  }
}
