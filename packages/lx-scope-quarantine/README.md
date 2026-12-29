# LXScopeQuarantine · Cleanup protection / 清理误删防护

Block PowerShell deletion before dispatch and move selected files into reversible local quarantine. Use verified backups and review each result. This independent tool is provided as is, without warranty.

执行前阻止 PowerShell 删除，手动隔离和还原选定文件。 本工具按现状提供，不作保证，操作前请备份并核对结果。

Use /lxguard. The gate applies to local Windows DSH pwsh tools only. Choose a project then a direct child in the Windows dialog. Review the file list before moving. For restore choose the same project and its .lx-hold- folder. Files with conflicts are never replaced. Empty folders stay in place. Do not commit held files to version control. This is a conservative command check, not a sandbox.

输入 /lxguard。只检查本机 Windows DSH PowerShell 工具。先选项目，再选直接子文件夹，确认文件清单后移存。还原时选相同项目和 .lx-hold- 目录。重名停止，空目录保留。不要将隔离文件提交至版本库。该功能不能代替沙箱。

Move and rename commands are blocked too. 移动和重命名命令也会被拦截。
