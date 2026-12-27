import { problem } from './kit.js'
export async function catalog(ctx, agent, signal) {
  signal.throwIfAborted()
  const { skills, workingDirectory: wd } = ctx
  if (!skills?.list || !wd?.ensure)
    problem(
      'Skill catalog unavailable. Enable the DSH skill service.',
      '技能目录不可用，请检查 DSH 技能服务。',
    )
  const local = (folder) => {
    signal.throwIfAborted()
    if (wd.host(agent.session) !== undefined ||
        (folder !== undefined && typeof wd.get === 'function' && wd.get(agent.session) !== folder))
      problem('Open a local session to check skills.', '请在本地会话中核对技能。')
  }
  local()
  const cwd = await wd.ensure(agent, signal)
  if (typeof cwd !== 'string' || !cwd)
    problem('Choose a local working directory.', '请选择本地工作目录。')
  local(cwd)
  const rows = await skills.list({ cwd, signal, scope: agent })
  local(cwd)
  if (!Array.isArray(rows) || rows.length > 5000)
    problem('Unexpected or very large skill catalog.', '技能目录异常或超过 5,000 项。')
  return rows.filter(
    (item) => typeof item?.name === 'string' && /^[a-z0-9][a-z0-9-]{0,127}$/u.test(item.name),
  )
}
