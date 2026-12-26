import { randomUUID } from 'node:crypto'

export const DEFAULT_BYTES = 4096
export const MAX_BYTES = 16384
const TTL = 10 * 60 * 1000
const PER_SESSION = 16
const invalidName = /[\u0000-\u001f\u007f<>:"|?*]/u
const device = /^(?:aux|con|conin\$|conout\$|prn|nul|com[1-9¹²³]|lpt[1-9¹²³])(?: *\.|$)/iu
const accepted = new Set(['file_path', 'max_bytes', 'cursor'])
const required = ['resolve', 'lstat', 'stat', 'contains', 'readByteRange']

export class ReadFailure extends Error {
  constructor(code) {
    super(code)
    this.code = code
  }
}

function fail(code) {
  throw new ReadFailure(code)
}

export function validate(input) {
  if (
    !input ||
    typeof input !== 'object' ||
    Array.isArray(input) ||
    Object.keys(input).some((k) => !accepted.has(k))
  )
    fail('INPUT')
  const { file_path, max_bytes = DEFAULT_BYTES, cursor } = input
  if (!Number.isSafeInteger(max_bytes) || max_bytes < 4 || max_bytes > MAX_BYTES) fail('INPUT')
  if (
    typeof file_path !== 'string' ||
    file_path.length > 4096 ||
    !file_path.isWellFormed() ||
    invalidName.test(file_path)
  )
    fail('PATH')
  const path = file_path.replaceAll('\\', '/').replace(/^\.\//u, '')
  const parts = path.split('/')
  if (
    parts.length > 64 ||
    path.startsWith('~') ||
    parts.some((p) => !p || /[. ]$/u.test(p) || device.test(p))
  )
    fail('PATH')
  if (
    cursor !== undefined &&
    (typeof cursor !== 'string' || !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/u.test(cursor))
  )
    fail('CURSOR')
  return { path, limit: max_bytes, cursor }
}

// Decode strictly. When the budget bisects a character the decoder retains only
// its unfinished suffix. Start the next read at the last fully consumed byte.
function decode(bytes, final) {
  let text
  try {
    text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes, { stream: !final })
  } catch {
    fail('NOT_TEXT')
  }
  if (text.includes('\0')) fail('NOT_TEXT')
  const consumed = new TextEncoder().encode(text).byteLength
  if (!final && consumed === 0) fail('NOT_TEXT')
  return { text, consumed }
}

function workspace(ctx, exec) {
  const session = exec?.agent?.session
  const wd = ctx.workingDirectory
  const fs = ctx.fs
  if (
    !session?.header?.cwd ||
    !exec.signal ||
    exec.host !== undefined ||
    typeof wd?.get !== 'function' ||
    typeof wd.host !== 'function' ||
    wd.host(session) !== undefined ||
    required.some((k) => typeof fs?.[k] !== 'function')
  )
    fail('WORKSPACE')
  const cwd = wd.get(session)
  if (typeof cwd !== 'string' || !/^(?:\/(?!\/)|[A-Za-z]:[\\/])/u.test(cwd)) fail('WORKSPACE')
  return { cwd, fs }
}

function sameFile(a, b) {
  return (
    a.fs === b.fs &&
    a.cwd === b.cwd &&
    a.rootKey === b.rootKey &&
    a.key === b.key &&
    a.size === b.size &&
    a.version === b.version
  )
}

async function inspect(ctx, exec, path, check) {
  check()
  const { cwd, fs } = workspace(ctx, exec)
  const signal = exec.signal
  const rootInfo = await fs.lstat(cwd, { cwd }, signal)
  if (rootInfo?.type !== 'directory') fail('PATH')
  const root = await fs.resolve(cwd, { signal })
  let current = ''
  for (const segment of path.split('/')) {
    check()
    current = current ? current + '/' + segment : segment
    const item = await fs.lstat(current, { cwd }, signal)
    if (!item) fail('ACCESS')
    if (item.type === 'symlink') fail('PATH')
    if (item.type !== (current === path ? 'file' : 'directory')) fail('REGULAR')
  }
  check()
  const target = await fs.resolve(path, { cwd, signal })
  if (
    !root?.targetKey ||
    !target?.targetKey ||
    root.targetKey === target.targetKey ||
    fs.contains(root, target) !== true
  )
    fail('PATH')
  const info = await fs.stat(target, signal)
  if (info?.type !== 'file') fail('REGULAR')
  if (
    !Number.isSafeInteger(info.size) ||
    info.size < 0 ||
    typeof info.version !== 'string' ||
    !info.version
  )
    fail('UNVERIFIED')
  check()
  const latest = workspace(ctx, exec)
  if (latest.fs !== fs || latest.cwd !== cwd) fail('CHANGED')
  return {
    target,
    stamp: {
      fs,
      cwd,
      rootKey: root.targetKey,
      key: target.targetKey,
      version: info.version,
      size: info.size,
    },
  }
}

// Cordis returns context-bound proxies. Capture the required services once per
// activation. Cordis disposes this reader when either injected service unloads.
export function createHostReader(ctx) {
  return createReader({ fs: ctx.fs, workingDirectory: ctx.workingDirectory })
}

// One map per live session, no file content or cursors persisted.
export function createReader(ctx, { now = Date.now } = {}) {
  let sessions = new WeakMap()
  let stopped = false
  function dispose() {
    stopped = true
    sessions = new WeakMap()
  }

  async function read(input, exec) {
    function check() {
      if (stopped || exec?.signal?.aborted) fail('CANCELLED')
    }
    check()
    const { path, limit, cursor } = validate(input)
    const session = exec?.agent?.session
    if (!session || typeof session !== 'object') fail('WORKSPACE')
    let records = sessions.get(session)
    if (!records) sessions.set(session, (records = new Map()))
    for (const [id, r] of records) if (r.expires <= now()) records.delete(id)
    const previous = records.get(cursor)
    if (
      cursor !== undefined &&
      (!previous || previous.path !== path || previous.agent !== exec.agent || previous.busy)
    )
      fail('CURSOR')
    if (previous) previous.busy = true
    try {
      const { target, stamp } = await inspect(ctx, exec, path, check)
      if (previous && !sameFile(stamp, previous.stamp)) fail('CHANGED')
      const start = previous?.offset ?? 0
      const length = Math.min(limit, stamp.size - start)
      check()
      const bytes = await stamp.fs.readByteRange(
        target,
        { offset: start, length: length || 1 },
        exec.signal,
      )
      check()
      if (!(bytes instanceof Uint8Array) || bytes.length !== length) fail('CHANGED')
      const after = await inspect(ctx, exec, path, check)
      if (!sameFile(stamp, after.stamp)) fail('CHANGED')
      if (previous && (records.get(cursor) !== previous || previous.expires <= now())) fail('CURSOR')
      const { text, consumed } = decode(bytes, start + length === stamp.size)
      const end = start + consumed
      const done = end === stamp.size
      const next_cursor = done ? '' : randomUUID()
      check()
      if (previous) records.delete(cursor)
      if (!done) {
        if (records.size >= PER_SESSION) records.delete(records.keys().next().value)
        records.set(next_cursor, {
          agent: exec.agent,
          path,
          stamp,
          offset: end,
          expires: now() + TTL,
          busy: false,
        })
      }
      return { text, start, end, total: stamp.size, done, next_cursor }
    } catch (e) {
      if (previous && e instanceof ReadFailure && e.code === 'CHANGED') records.delete(cursor)
      check()
      if (e instanceof ReadFailure) throw e
      if (e?.name === 'AbortError' || e?.code === 'FS_ABORTED') fail('CANCELLED')
      fail('ACCESS')
    } finally {
      if (previous) previous.busy = false
    }
  }
  return { read, dispose }
}
