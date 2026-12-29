// Run only against quiescent, trusted copies. Never pass live or remote directories.
import * as fs from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { createReadStream, constants } from 'node:fs'
import { resolve, parse, relative, sep, join, isAbsolute, dirname } from 'node:path'
import { run } from './feature.js'
const zh = process.argv.includes('--zh-CN')
function check(ok) {
  if (!ok)
    throw Error(
      zh
        ? '需要互相独立的本地目录。拒绝链接、别名或同盘备份。'
        : 'Use separate local roots. Links, aliases or a same-volume backup are refused.',
    )
}
async function folder(p) {
  check(p && !/^[\\/]{2}/.test(p))
  const dir = resolve(p)
  for (let path = dir; ; path = dirname(path)) {
    const st = await fs.lstat(path)
    check(st.isDirectory() && !st.isSymbolicLink() && (await fs.realpath(path)) === path)
    if (path === parse(path).root) break
  }
  return dir
}
async function scan(dir, dest) {
  const record = Object.create(null)
  async function visit(p) {
    for (const item of await fs.readdir(p, { withFileTypes: true })) {
      const f = join(p, item.name),
        k = relative(dir, f)
      const stat = await fs.lstat(f)
      check(!stat.isSymbolicLink() && (await fs.realpath(f)) === f)
      if (stat.isDirectory()) {
        await visit(f)
        continue
      }
      check(stat.isFile() && stat.nlink === 1)
      let target = f
      if (dest) {
        target = join(dest, k)
        await fs.mkdir(dirname(target), { recursive: true })
        await fs.copyFile(f, target, constants.COPYFILE_EXCL)
      }
      const hash = createHash('sha256')
      for await (const chunk of createReadStream(target)) hash.update(chunk)
      record[k.split(sep).join('/')] =
        String((await fs.stat(target)).size) + ' · ' + hash.digest('hex')
    }
  }
  await visit(dir)
  return record
}
try {
  const [src, backup, empty] = await Promise.all(process.argv.slice(2, 5).map(folder))
  check(src && backup && empty)
  for (const x of [src, backup, empty])
    for (const y of [src, backup, empty])
      if (x !== y) {
        const k = relative(x, y)
        check(isAbsolute(k) || k.startsWith('..' + sep))
      }
  check(
    new Set([src, backup, empty]).size === 3 &&
      (await fs.stat(src)).dev !== (await fs.stat(backup)).dev &&
      !(await fs.readdir(empty)).length,
  )
  const original = await scan(src)
  const temp = await fs.mkdtemp(join(empty, 'restore-'))
  try {
    const result = await run(
      { original, backup: await scan(backup, temp), trial: true, independent: true },
      { zh },
    )
    console.log(
      JSON.stringify(
        { rows: result.rows, manifest: JSON.parse(result.files['restore-check.json']) },
        null,
        2,
      ),
    )
    if (result.rows.some((r) => r[0] !== 'verified')) process.exitCode = 1
  } finally {
    await fs.rm(temp, { recursive: true, force: false })
  }
} catch (e) {
  console.error(e.message)
  process.exitCode = 2
}
