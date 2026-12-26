// Generated from tooling/panels.json
export default {
  "id": "lx-line-treaty",
  "identity": "LXLineTreaty",
  "version": "0.2.0",
  "command": "lxeolrules",
  "title": [
    "Line-ending policy conflicts",
    "换行规则冲突核对"
  ],
  "heading": [
    "Line-ending policy conflicts help",
    "换行规则冲突核对用法"
  ],
  "action": [
    "Check endings",
    "核对换行"
  ],
  "verb": "check",
  "hint": [
    "Project file",
    "项目内文件"
  ],
  "intro": [
    "Compare root EditorConfig and Git line-ending rules against the actual line breaks of one UTF-8 file.",
    "对指定文件匹配根目录 EditorConfig 与 Git 属性中的换行规则，列出来源行和实测差异。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "run.cmd",
  "files": true,
  "tool": "lx_line_treaty",
  "tone": "#176154",
  "path": "M4 5h16v6H7m4-4-4 4 4 4M4 19h5m4 0h7",
  "detail": [
    "Enter a target file. Root .editorconfig and .gitattributes are read alongside it.",
    "输入待查文件，插件会同时读取项目根目录的 .editorconfig 和 .gitattributes。"
  ],
  "limits": [
    "Target up to 4 MiB. Each root rule file up to 128 KiB and 4,096 lines. Supports simple *, ** and ? patterns plus EditorConfig brace lists. Nested, global, case-folding and platform defaults require separate review.",
    "目标限 4 MiB。两份根规则各限 128 KiB、4,096 行。支持简单的 *、**、? 和 EditorConfig 花括号枚举。嵌套、全局、大小写折叠和平台默认规则请另查。"
  ],
  "guide": [
    [
      "Check reported rule lines against the actual repository. For Git, `git check-attr text eol -- run.cmd` shows the effective attributes for that path."
    ],
    [
      "按报告行号核对原配置。可另用 `git check-attr text eol -- run.cmd` 查询 Git 对该路径的实际属性。"
    ]
  ]
}
