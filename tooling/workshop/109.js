export async function solve(d, h) {
  const { row, need, list, text, tr, file, size, ok, path } = h
  const assets = new Map(),
    links = [],
    byName = new Set()
  for (const item of list(d.assets)) {
    const key = text(item.sha256).toLowerCase()
    need(/^[0-9a-f]{64}$/.test(key))
    byName.add(item.name)
    if (!assets.has(key)) assets.set(key, path(item.name))
  }
  for (const ref of list(d.refs)) {
    const name = text(ref.name)
    const match = assets.get(String(ref.sha256).toLowerCase())
    const reason = match
      ? null
      : byName.has(name)
        ? tr('Name only, digest mismatch', '同名但摘要不符')
        : tr('No verified backup', '无匹配备份')
    row(match ? 'matched' : 'missing', name, match || reason)
    links.push({ name, copy: match || null, reason, position: ref.position ?? null })
  }
  file('links.json', links)
  file(
    'index.html',
    '<!doctype html><meta charset=utf-8><title>Recovered attachments</title><ol>' +
      links
        .map(({ name, copy }) => {
          const label = name.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
          return (
            '<li>' +
            (copy
              ? '<a download rel="noreferrer" href="./assets/' +
                copy.split('/').map(encodeURIComponent).join('/') +
                '">' +
                label +
                '</a>'
              : label + ' — ' + tr('Missing', '缺失')) +
            '</li>'
          )
        })
        .join('') +
      '</ol>',
  )
  return { matches: [...new Set(links.map((x) => x.copy).filter(Boolean))] }
}
