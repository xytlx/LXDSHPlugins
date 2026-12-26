import { natural } from './history.js'

// DSH 0.3.0-rc.5 reports disjoint input, cache read and cache write
// buckets. Reasoning is already included in output. A missing optional
// bucket is not evidence for an exact zero.
export function sample(event) {
  const data = event.d
  let raw = data.usage
  if (!raw && Array.isArray(data.stream)) {
    const entry = data.stream.findLast(
      (item) => item?.type === 'chunk' && item.chunk?.type === 'usage',
    )
    raw = entry?.chunk?.usage
  }
  if (!raw) return
  const {
    inputTokens: fresh,
    cacheReadTokens: read,
    cacheWriteTokens: write,
    outputTokens: out,
    totalTokens: total,
    reasoningTokens: reason,
  } = raw
  if (
    !natural(fresh) ||
    !natural(out) ||
    [read, write, total, reason].some((v) => v !== undefined && !natural(v)) ||
    reason > out
  )
    return
  const known = fresh + (read ?? 0) + (write ?? 0)
  if (!natural(known) || !natural(known + out)) return
  const detailed = read !== undefined && write !== undefined
  if (total !== undefined && (total - out < known || (detailed && total - out !== known))) return
  return {
    input: total === undefined ? known : total - out,
    out,
    read,
    write,
    detailed,
    exact: total !== undefined || detailed,
  }
}
