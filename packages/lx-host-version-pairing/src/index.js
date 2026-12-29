import { createUserCommand } from './user-command.js'
import { create } from './feature.js'
import d from './profile.js'

async function settings(ctx) {
  try {
    const service = ctx.get('storageDomain')
    if (!service) return
    const { defineDomain } = await import('@deepseek-ai/dsh-storage-domain')
    const { z } = await import('zod')
    return await service.open(
      defineDomain({
        name: d.id.replaceAll('-', '_'),
        version: 1,
        tables: {},
        global: { schema: z.string(), initial: '{}' },
      }),
    )
  } catch {
    /* A missing preference store never disables the check. */
  }
}
export const inject = [
  'commands',
  ...(d.files ? ['tools', 'fs', 'workingDirectory'] : []),
  ...(d.requires || []),
]
export async function apply(ctx) {
  // An early Cordis service may be ready before the optional storage backend.
  // Resolve it on first use. One shared promise prevents duplicate domain opens.
  let prefs, opening
  const ready = () =>
    (opening ??= settings(ctx).then((value) => {
      prefs = value
    }))
  const read = () => {
    try {
      const v = JSON.parse(prefs?.global.get() || '{}')
      if (v && typeof v === 'object' && !Array.isArray(v)) return v
    } catch {
      /* recover on a fresh preference */
    }
    return {}
  }
  let queue = Promise.resolve()
  const store = (key) => ({
    ready,
    read: () => read()[key],
    write(value) {
      const task = queue
        .then(async () => {
          if (!prefs) return false
          await prefs.global.set(JSON.stringify({ ...read(), [key]: value }))
          return true
        })
        .catch(() => false)
      queue = task
      return task
    },
  })
  ctx.effect(() => async () => {
    await opening
    await queue
    await prefs?.close()
  })
  const language = store('language')
  const env = { ctx, storage: store('baseline') }
  if (d.paths) {
    env.execFile = process.execPath
    env.home = process.env.DSH_HOME
  }
  const run = create(env)
  let perform = run
  if (d.files) {
    const { attach } = await import('./file-tool.js')
    perform = attach(ctx, d, run, language)
  }
  ctx.commands.register({
    name: d.command,
    description: d.identity + ' · ' + d.title[0] + ' / ' + d.title[1],
    input: {
      hint: [
        d.verb + (d.noInput ? '' : ' <input>'),
        ...(d.extra || []).map(([k]) => k),
        'help',
        'en',
        'zh-CN',
      ].join(' | '),
    },
    recordInput: false,
    handler: createUserCommand(d, language, perform),
  })
}
