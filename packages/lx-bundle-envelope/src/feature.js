import { gunzipSync } from 'node:zlib'
import { report, problem, validateFile } from './kit.js'
const stop = () =>
  problem(
    'Unsupported or damaged npm tar archive. Use a regular, unmodified .tgz.',
    '归档格式不支持或内容损坏，请选择完整的 npm .tgz。',
  )
const decode = (b) => {
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(b)
  } catch {
    stop()
  }
}
function field(block, start, size) {
  const bytes = block.subarray(start, start + size)
  const end = bytes.indexOf(0)
  if (end < 0) return decode(bytes)
  if (bytes.subarray(end).some((b) => b !== 0 && b !== 32)) stop()
  return decode(bytes.subarray(0, end))
}
function octal(block, start, n) {
  const s = field(block, start, n).trim()
  if (!/^[0-7]{1,12}$/u.test(s)) stop()
  return Number.parseInt(s, 8)
}
function scan(data, signal) {
  const files = new Map(),
    names = new Set()
  let i = 0
  while (i + 512 <= data.length) {
    signal.throwIfAborted()
    const h = data.subarray(i, i + 512)
    if (h.every((b) => b === 0)) {
      if (data.length - i < 1024 || data.subarray(i).some((b) => b !== 0)) stop()
      return files
    }
    if (names.size >= 2400) problem('At most 2,400 tar entries.', '最多检查 2,400 个归档条目。')
    let checksum = 0
    for (let j = 0; j < h.length; j++) checksum += j >= 148 && j < 156 ? 32 : h[j]
    if (checksum !== octal(h, 148, 8) || field(h, 257, 6).trim() !== 'ustar') stop()
    const size = octal(h, 124, 12),
      type = h[156]
    const prefix = field(h, 345, 155),
      leaf = field(h, 0, 100),
      dir = type === 53
    const raw = (prefix ? prefix + '/' : '') + leaf
    if (
      !raw.startsWith('package/') ||
      raw.includes('\\') ||
      !leaf ||
      (!dir && type !== 48 && type !== 0) ||
      (dir && size)
    )
      stop()
    let path = raw.slice(8)
    if (dir) path = path.replace(/\/$/u, '')
    if ((!dir || path) && validateFile(path) !== path) stop()
    const normalized = path.normalize('NFC').toLowerCase()
    if (names.has(normalized)) stop()
    names.add(normalized)
    i += 512
    if (i + size > data.length) stop()
    if (!dir) files.set(path, data.subarray(i, i + size))
    i += Math.ceil(size / 512) * 512
  }
  stop()
}
export function create() {
  return async ({ arg, files, signal }) => {
    const bytes = await files.bytes(arg, 8 * 1024 * 1024)
    if (bytes[0] !== 31 || bytes[1] !== 139) stop()
    let body
    try {
      body = gunzipSync(bytes, { maxOutputLength: 24 * 1024 * 1024 })
    } catch {
      stop()
    }
    if (body.length % 512) stop()
    const table = scan(body, signal)
    const raw = table.get('package.json')
    if (!raw || raw.length > 262144)
      problem('Missing or oversized package.json.', '缺少 package.json 或清单过大。')
    let manifest
    try {
      manifest = JSON.parse(decode(raw))
    } catch {
      stop()
    }
    if (!manifest || Array.isArray(manifest) || typeof manifest !== 'object') stop()
    const rows = []
    let count = 0,
      bad = 0
    const inspect = (label, entry) => {
      if (typeof entry !== 'string') {
        rows.push([label[0] + ' · no simple file declaration', label[1] + ' · 缺少可识别的文件声明'])
        bad++
        return
      }
      const path = validateFile(entry)
      const ok = !!table.get(path)?.length
      if (ok) count++
      else bad++
      const value = path.length > 130 ? path.slice(0, 126) + '…' : path
      rows.push([
        label[0] + ' · ' + (ok ? 'present' : 'missing') + ' · ' + value,
        label[1] + ' · ' + (ok ? '存在' : '缺件或空文件') + ' · ' + value,
      ])
    }
    inspect(['Patch', '补丁'], manifest.dsh?.bundle?.patch)
    const exports = manifest.exports
    const entry = typeof exports === 'string' ? exports : (exports?.['.'] ?? manifest.main)
    const js = (v) => (typeof v === 'object' && v ? (v.import ?? v.default ?? v.require) : v)
    inspect(['Host', '宿主入口'], js(entry))
    if (manifest.dsh?.client) inspect(['Client', '客户端入口'], js(exports?.['./client']))
    const scripts = ['preinstall', 'install', 'postinstall', 'prepare', 'prepack', 'postpack'].filter(
      (k) => Object.hasOwn(manifest.scripts || {}, k),
    )
    if (scripts.length)
      rows.push([
        'Install or build scripts · ' + scripts.join(', '),
        '安装脚本 · ' + scripts.join(', '),
      ])
    if (table.has('binding.gyp'))
      rows.push(['Native build file present · binding.gyp', '含原生构建文件 · binding.gyp'])
    rows.push([
      'Static file checks only. No code or dependency ran. This is not a safety verdict.',
      '仅静态检查文件。未运行代码或依赖，不能据此判断插件安全。',
    ])
    return report(
      [
        count + ' declared files present · review ' + bad + ' · scripts ' + scripts.length,
        '声明文件存在 ' + count + ' 项 · 需核对 ' + bad + ' 项 · 脚本 ' + scripts.length,
      ],
      rows,
    )
  }
}
