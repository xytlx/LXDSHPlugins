export class CheckError extends Error {
  constructor(en, zh) {
    super('Check failed')
    this.copy = [en, zh]
  }
}
export function problem(en, zh) {
  throw new CheckError(en, zh)
}
export const report = (head, rows = []) => ({ head, rows })
export function display(result, lang = 0) {
  return [result.head, ...result.rows].map((row) => row[lang]).join('\n')
}
export function clean(s, len = 98) {
  return String(s)
    .replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/gu, ' ')
    .slice(0, len)
}
export function segments(s, max = 16) {
  const items = s.split('|').map((x) => x.trim())
  if (!s || items.length > max || items.some((v) => !v))
    problem('Separate up to ' + max + ' entries with |.', '请用 | 分隔，最多 ' + max + ' 项。')
  return items
}
export function validateFile(name) {
  const path = (typeof name === 'string' ? name : '').replaceAll('\\', '/').replace(/^\.\//u, '')
  const parts = path.split('/')
  if (
    !path ||
    !path.isWellFormed() ||
    path.length > 4096 ||
    path.startsWith('~') ||
    parts.length > 64 ||
    /[\u0000-\u001f\u007f<>:"|?*]/u.test(path) ||
    parts.some(
      (x) =>
        !x ||
        /[. ]$/u.test(x) ||
        /^(?:aux|con|conin\$|conout\$|prn|nul|com[1-9¹²³]|lpt[1-9¹²³])(?: *\.|$)/iu.test(x),
    )
  )
    problem(
      'Use a regular file relative to the current project. Avoid parent paths, links and device names.',
      '请使用当前项目内普通文件的相对路径，避开上级目录、链接与设备名。',
    )
  return path
}
export function resolveLink(doc, name, within = false) {
  const base = validateFile(doc).split('/').slice(0, -1)
  let target
  try {
    target = decodeURIComponent(name).replaceAll('\\', '/')
  } catch {
    problem('Invalid URI encoding.', '链接编码无效。')
  }
  if (!target || target.startsWith('~') || target.startsWith('/') || target.includes(':'))
    problem('Unsafe link target.', '不安全的链接目标。')
  const min = within ? base.length : 0
  for (const part of target.split('/')) {
    if (!part || part === '.') continue
    if (part === '..') {
      if (base.length <= min) problem('Outside the allowed folder.', '超出允许目录。')
      base.pop()
    } else base.push(part)
  }
  return validateFile(base.join('/'))
}

export function quantity(n, one, many = one + 's') {
  return n + ' ' + (n === 1 ? one : many)
}
