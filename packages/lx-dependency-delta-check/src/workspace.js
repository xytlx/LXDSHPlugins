import { problem, validateFile } from './kit.js'
const siteError = () =>
  problem('Use a local project with an explicit working folder.', '请打开明确设置了工作目录的本地项目。')
const changed = () =>
  problem('The file or folder changed. Run the check again.', '文件或目录发生变化，请重新检查。')
const restricted = () =>
  problem(
    'Check the relative path and access. Only ordinary files without links are supported.',
    '请核对相对路径与权限。只支持不经过链接的普通文件。',
  )
export function workspace(ctx, exec) {
  const session = exec?.agent?.session
  const { fs, workingDirectory: wd } = ctx
  const signal = exec.signal
  let count = 0,
    budget = 48 * 1024 * 1024
  function cwd() {
    signal?.throwIfAborted()
    if (
      !session?.header?.cwd ||
      !fs ||
      !wd ||
      exec.host !== undefined ||
      wd.host(session) !== undefined ||
      !signal
    )
      siteError()
    const dir = wd.get(session)
    if (typeof dir !== 'string' || !/^(?:\/(?!\/)|[A-Za-z]:[\\/])/u.test(dir)) siteError()
    return dir
  }
  async function inspect(name) {
    const path = validateFile(name)
    const dir = cwd()
    if (++count > 320) problem('Too many file checks in one request.', '单次文件检查数已达上限。')
    const meta = await fs.lstat(dir, { cwd: dir }, signal)
    if (meta?.type !== 'directory') restricted()
    const base = await fs.resolve(dir, { signal })
    let prefix = ''
    for (const part of path.split('/')) {
      signal.throwIfAborted()
      prefix = prefix ? prefix + '/' + part : part
      const item = await fs.lstat(prefix, { cwd: dir }, signal)
      if (item?.type !== (prefix === path ? 'file' : 'directory')) restricted()
    }
    const file = await fs.resolve(path, { cwd: dir, signal })
    if (
      !base?.targetKey ||
      !file?.targetKey ||
      file.targetKey === base.targetKey ||
      fs.contains(base, file) !== true
    )
      restricted()
    const stat = await fs.stat(file, signal)
    if (
      stat?.type !== 'file' ||
      !Number.isSafeInteger(stat.size) ||
      stat.size < 0 ||
      typeof stat.version !== 'string' ||
      !stat.version
    )
      restricted()
    if (cwd() !== dir) changed()
    return {
      file,
      size: stat.size,
      version: stat.version,
      key: file.targetKey,
      base: base.targetKey,
      dir,
    }
  }
  async function info(name) {
    const { size, version } = await inspect(name)
    return { size, version }
  }
  async function bytes(name, max = 2 * 1024 * 1024, head = false) {
    const before = await inspect(name)
    const n = head ? Math.min(max, before.size) : before.size
    if (!Number.isSafeInteger(max) || max < 1 || n > max || n > budget)
      problem(
        'File exceeds the local check limit. Try a smaller copy.',
        '文件超过本地检查上限，请改用较小副本。',
      )
    budget -= n
    const out = await fs.readByteRange(before.file, { offset: 0, length: Math.max(n, 1) }, signal)
    signal.throwIfAborted()
    if (!(out instanceof Uint8Array) || out.length !== n) changed()
    const after = await inspect(name)
    if (['dir', 'key', 'base', 'size', 'version'].some((k) => before[k] !== after[k])) changed()
    return Buffer.from(out.buffer, out.byteOffset, out.byteLength)
  }
  async function text(name, max) {
    const b = await bytes(name, max)
    try {
      const decoded = new TextDecoder('utf-8', { fatal: true }).decode(b)
      if (!decoded.includes('\0')) return decoded
    } catch {
      /* translated below */
    }
    problem('Use a UTF-8 text file without NUL bytes.', '请使用无空字节的 UTF-8 文本。')
  }
  return { info, bytes, text }
}
