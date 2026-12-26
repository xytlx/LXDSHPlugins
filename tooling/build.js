import { writeFile } from 'node:fs/promises'
import { artifact } from './web-dock.js'
import panels from './panels.json' with { type: 'json' }

for (const panel of panels) {
  if (!/^lx-[a-z0-9-]+$/.test(panel.id)) throw Error('Invalid package id')
  const url = new URL('../packages/' + panel.id + '/src/client.js', import.meta.url)
  await writeFile(url, artifact(panel))
}
