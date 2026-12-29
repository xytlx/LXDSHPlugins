export async function solve(d, h) {
  const { row, need, list, text, tr, file, size, ok, path } = h
  const seen = new Set(),
    issues = []
  if (d.limit != null) need(Number.isInteger(d.limit) && d.limit > 0)
  for (const s of list(d.skills)) {
    const id = text(s.id),
      v = s.description,
      t = d.limit
    const bad =
      typeof s.provider !== 'string' ||
      !s.provider.trim() ||
      typeof v !== 'string' ||
      !v.trim() ||
      !v.isWellFormed()
    const breaks = !bad && t && v.length > t && !v.slice(0, t).isWellFormed()
    const status = seen.has(id)
      ? 'duplicate'
      : bad
        ? 'invalid'
        : breaks
          ? 'split'
          : t
            ? 'verified'
            : 'unknown'
    seen.add(id)
    const field = typeof s.provider !== 'string' || !s.provider.trim() ? 'provider' : 'description'
    row(
      status,
      id,
      status === 'duplicate'
        ? 'id'
        : breaks
          ? field + ' [' + (t - 1) + ']'
          : bad
            ? field
            : t
              ? v.length
              : tr('No limit supplied', '未提供阈值'),
    )
    if (!['verified', 'unknown'].includes(status))
      issues.push({
        id,
        status,
        field: status === 'duplicate' ? 'id' : field,
        safePrefix: breaks ? v.slice(0, t - 1) : undefined,
      })
  }
  file('skill-issues.json', issues)
  file(
    'reproduce.json',
    d.skills
      .filter(
        (
          (ids) => (x) =>
            ids.has(x.id)
        )(new Set(issues.map((y) => y.id))),
      )
      .map(({ id, provider, description }) => ({
        id,
        provider: typeof provider === 'string' ? provider : null,
        description,
      })),
  )
  file(
    'repair.txt',
    tr(
      'Use unique IDs, non-empty string providers and complete Unicode characters. Test each correction separately in an isolated profile.',
      '请使用唯一标识、非空字符串提供者和完整字符。在隔离配置中逐项复验。',
    ),
  )
}
