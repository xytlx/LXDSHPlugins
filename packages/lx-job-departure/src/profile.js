// Generated from tooling/panels.json
export default {
  "id": "lx-job-departure",
  "identity": "LXJobDeparture",
  "command": "lxjobs",
  "title": [
    "Background job check",
    "后台任务离场检查"
  ],
  "heading": [
    "Background job check help",
    "后台任务离场检查用法"
  ],
  "action": [
    "Refresh",
    "刷新"
  ],
  "verb": "check",
  "hint": [
    "No input",
    "无需参数"
  ],
  "intro": [
    "Review background jobs owned by this session before you leave.",
    "按会话检查运行中和已结束作业、持续时间与未知状态。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "",
  "noInput": true,
  "requires": [
    "jobs"
  ],
  "path": "M12 4a8 8 0 1 0 8 8M12 8v5l4 2M16 3h5v5m-5 0 5-5",
  "tone": "#834825",
  "detail": [
    "Review running, stopping and ended jobs. Verify unknown exit codes before leaving.",
    "核对运行中、停止中与已结束的作业。离开前请复核未知退出码。"
  ],
  "limits": [
    "Uses only the live jobs registered to this session. Excludes unowned jobs, other sessions, system processes and removed records. Lists up to 24 with active jobs first. No command labels, progress, output or process control. A finished job may lack an exit code.",
    "仅查询本会话登记且仍在保留的作业。排除无归属作业、其他会话、系统进程及已清除记录。最多列出 24 项，活动作业优先。不读取命令、进度与输出，不控制进程。已结束不代表退出码已知。"
  ],
  "allowEmpty": true
}
