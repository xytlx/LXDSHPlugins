import { problem } from './kit.js'
function invalid() {
  problem(
    'Schedule list unavailable, too large or changing. Retry with a stable list of up to 5,000 entries.',
    '计划列表不可用、超过 5,000 项或正在变化，请稍后重试。',
  )
}
export async function schedules(ctx, signal) {
  const all = [],
    ids = new Set()
  let total
  if (!ctx.schedule?.list) invalid()
  do {
    signal.throwIfAborted()
    const page = await ctx.schedule.list({ offset: all.length, limit: 200 })
    signal.throwIfAborted()
    if (
      !page ||
      !Number.isSafeInteger(page.total) ||
      page.total < 0 ||
      page.total > 5000 ||
      (total !== undefined && total !== page.total) ||
      page.offset !== all.length ||
      !Array.isArray(page.items) ||
      page.items.length > 200 ||
      page.items.length + all.length > page.total ||
      (!page.items.length && page.total !== 0)
    )
      invalid()
    total = page.total
    for (const item of page.items) {
      if (!item || typeof item.id !== 'string' || !item.id || ids.has(item.id)) invalid()
      ids.add(item.id)
      const status = ['active', 'paused', 'ended'].includes(item.status) ? item.status : 'unknown'
      const kind = item.target?.kind,
        target = ['new', 'new_once', 'session'].includes(kind) ? kind : 'unknown'
      const at = item.scheduledAt
      const ms =
        typeof at === 'string' &&
        /^\d{4}-\d\d-\d\dT\d\d:\d\d(?::\d\d(?:\.\d+)?)?(?:Z|[+-]\d\d:\d\d)$/u.test(at)
          ? Date.parse(at)
          : NaN
      all.push({
        no: all.length + 1,
        status,
        target,
        at: Number.isFinite(ms) ? ms : null,
        running: item.executionActive === true,
      })
    }
  } while (all.length < total)
  return all
}
export function utc(ms) {
  return new Date(ms).toISOString().replace('T', ' ').replace('.000Z', 'Z')
}
