export async function solve(d, h) {
  const { row, need, list, text, tr, file, size, ok, path } = h
  const jobs = []
  for (const v of list(d.repos)) {
    const place = path(v.path)
    need(['submodule', 'nested'].includes(v.type))
    const code =
      v.type === 'nested'
        ? v.head
          ? 'independent'
          : 'nested'
        : !v.head
          ? 'uninitialized'
          : !v.pointer
            ? 'unknown'
            : v.head !== v.pointer
              ? 'mismatch'
              : v.dirty
                ? 'changed'
                : 'verified'
    const detail =
      (v.pointer || '—') +
      ' → ' +
      (v.head || '—') +
      (v.dirty ? tr(' · uncommitted', ' · 未提交') : '')
    jobs.push({ place, code, detail })
  }
  jobs.sort((a, b) => b.place.split('/').length - a.place.split('/').length)
  for (const v of jobs) row(v.code, v.place, v.detail)
  file('review-order.json', {
    children: jobs,
    parent: tr(
      'Check parent pointers after child commits. Verify remotes separately.',
      '先复核子仓提交再核对父仓指针，另行检查远端。',
    ),
  })
}
