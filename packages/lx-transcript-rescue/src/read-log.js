import { createReadStream } from 'node:fs'
import { createZstdDecompress } from 'node:zlib'
import { pipeline } from 'node:stream/promises'
import { run } from './feature.js'
const file = process.argv[2],
  zh = process.argv.includes('--zh-CN')
const error = zh
  ? '输入不完整，无法验证压缩帧。请保留原件。'
  : 'Incomplete stream. Frame could not be verified. Keep the original.'
try {
  const parts = []
  let n = 0
  await pipeline(
    createReadStream(file),
    ...(/\.zs(td|t)$/i.test(file) ? [createZstdDecompress()] : []),
    async (stream) => {
      for await (const chunk of stream) {
        n += chunk.length
        if (n > 134217728) throw Error()
        parts.push(chunk)
      }
    },
  )
  const { lines } = await import('./lines.js')
  const result = await run(lines(new Blob(parts)), { zh })
  process.stdout.write(result.files['recovered.md'] + '\n')
} catch {
  console.error(error)
  process.exitCode = 2
}
