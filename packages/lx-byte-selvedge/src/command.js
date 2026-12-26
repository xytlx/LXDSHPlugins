import { randomUUID } from 'node:crypto'
import { ReadFailure, validate } from './reader.js'

const NAME = 'lx_read_text'
const KNOWN_FAILURE =
  /\[LXBS_(INPUT|PATH|WORKSPACE|ACCESS|REGULAR|UNVERIFIED|CHANGED|CURSOR|NOT_TEXT|CANCELLED)\]/u

// Use the active tool registry, including its guards, on every user request.
// A program-mode agent exposes only run_code. Never run a shell or interpolate
// a path into executable syntax. The full argument object is a JSON literal.
export function createDispatch(ctx) {
  const pending = new Map()
  ctx.on('tools/result', (exec, result) => {
    if (exec.name !== NAME) return
    const slot = pending.get(exec.rootCallId)
    if (slot && exec.agent === slot.agent) slot.child = result
  })
  return async function dispatch(agent, args, signal) {
    const id = randomUUID()
    const native = !!ctx.tools.get(NAME, agent)
    if (!native && !ctx.tools.get('run_code', agent)) throw new ReadFailure('UNAVAILABLE')
    const slot = { agent }
    const call = {
      type: 'tool-call',
      id,
      name: native ? NAME : 'run_code',
      arguments: JSON.stringify(
        native
          ? args
          : {
              description: 'LXByteSelvedge · Read one text segment',
              code: 'await tools.lx_read_text(' + JSON.stringify(args) + ')',
            },
      ),
    }
    if (!native) pending.set(id, slot)
    try {
      const response = await ctx.tools.execute({ agent, signal, calls: [call] })
      const root = response.results[0]?.result
      const selected = native ? root : slot.child
      if (!root || root.isError || !selected || selected.isError || !selected.value) {
        // Map only this plugin's fixed error identifiers. Do not relay host logs.
        const diagnostic = selected?.isError ? selected.content?.[0]?.text : ''
        const code = typeof diagnostic === 'string' && diagnostic.match(KNOWN_FAILURE)?.[1]
        throw new ReadFailure(code || 'ACCESS')
      }
      return selected.value
    } finally {
      pending.delete(id)
    }
  }
}

export function createCommand(ui, dispatch) {
  const current = new WeakMap()
  const busy = new WeakSet()
  return async function handler({ agent, rawInput, signal }) {
    const input = rawInput.trim()
    const zh = () => ui.language() === 'zh-CN'
    const failure = (code) => ({
      kind: 'error',
      text: ui.explain(code) + ' ' + (zh() ? '输入 /lxread 查看用法。' : 'Type /lxread for help.'),
    })
    if (!/^(?:open|next|stop)(?:\s|$)/u.test(input)) return ui.command(input)
    if (!agent) return failure('WORKSPACE')
    if (busy.has(agent)) return failure('BUSY')
    if (input === 'stop') {
      current.delete(agent)
      return { kind: 'success', text: zh() ? '已清除本次续读位置。' : 'Reading position cleared.' }
    }
    const path = /^open[ \t]+([^\r\n]+)$/u.exec(input)?.[1]
    if (/^open(?:\s|$)/u.test(input)) current.delete(agent)
    if (!path && input !== 'next') return failure('USAGE')
    const args = path ? { file_path: path } : current.get(agent)
    if (!args) return failure('NO_PAGE')
    busy.add(agent)
    try {
      validate(args)
      signal.throwIfAborted()
      const value = await dispatch(agent, args, signal)
      signal.throwIfAborted()
      if (value.done) current.delete(agent)
      else current.set(agent, { file_path: args.file_path, cursor: value.next_cursor })
      const pos = '[' + value.start + ', ' + value.end + ') / ' + value.total
      const next = value.done
        ? zh()
          ? '已读完'
          : 'End of file'
        : zh()
          ? '继续 /lxread next'
          : 'Continue with /lxread next'
      return {
        kind: 'success',
        text: (zh() ? '字节 ' : 'Bytes ') + pos + ' · ' + next + '\n\n' + value.text,
      }
    } catch (e) {
      const code = signal.aborted ? 'CANCELLED' : e instanceof ReadFailure ? e.code : 'ACCESS'
      if (code === 'CHANGED' || code === 'CURSOR') {
        current.delete(agent)
        return {
          kind: 'error',
          text:
            ui.explain(code) +
            ' ' +
            (zh()
              ? '请重新输入 /lxread open 和文件相对路径。'
              : 'Restart with /lxread open and the relative file path.'),
        }
      }
      return failure(code)
    } finally {
      busy.delete(agent)
    }
  }
}
