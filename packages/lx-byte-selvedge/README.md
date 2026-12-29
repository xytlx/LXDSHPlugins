# LXByteSelvedge

**Read the next part of a long line.** One request returns one segment of a local UTF-8 file. This works with a minified JSON file, a long log record or text without line breaks. The built-in `read` tool remains available.

## Install and try

Use the Windows Web profile in DeepSeek Harness **0.3.0-rc.5** or **0.4.0-rc.1**. Other Host versions are outside this build's declared range. Keep the `.tgz` intact. Use **Copy segment** for the current text without progress labels or cursor. 点「复制本段」只复制当前正文，不含进度与续读凭据。

1. Open the Plugins page and choose the option to install a third-party plugin. Enter the absolute path of `lx-byte-selvedge-0.4.1.tgz` on the machine running the Host. Check the package name and enable it. Restart the profile if requested.
2. In a local project, send `/lxread help`. A panel opens above the Web composer, including in a new session. Enter a project-relative path, choose **Open**, then **Next segment**. Language buttons switch between English and 简体中文. You can also use `/lxread zh-CN` and `/lxread en`. Closing the panel hides it. Stopping forgets the reading position.
3. Try the commands below. Replace the example path with a UTF-8 text file inside the project. Spaces need no quotes. Each command requests just one page.

```text
/lxread open logs/sample file.json
/lxread next
/lxread stop
```

The first page starts at byte zero. The displayed range includes its first byte and excludes the end. Use `next` until you see “End of file”. The `stop` command clears the manual reading position. It cannot erase text already in the session. Opening a different file clears the previous position even if the new request fails.

If the matching DSH CLI is installed, the Web profile also accepts `dsh plugin --profile web add ./lx-byte-selvedge-0.4.1.tgz`. Use the archive's real path. A local tarball must stay available for package-manager operations. Keep a copy until you uninstall.

## Agent use

Ask the agent to call `lx_read_text` once for the file. Example arguments follow.

```json
{"file_path":"logs/sample file.json","max_bytes":2000}
```

A successful result contains `text`, `start`, `end`, `total`, `done` and `next_cursor`. To continue, pass the same `file_path` with `cursor` set to the previous `next_cursor`. Stop at `done`. The default is 4096 bytes and the allowed range is 4–16384. A segment may be a few bytes shorter so a UTF-8 code point remains intact. Combined characters or complete JSON structures can cross segments. Manual commands and explicit agent cursors are separate.

## Limits and recovery

- Use relative paths in an explicit local project. Parent traversal, links, remote execution targets, directories, NUL bytes and malformed UTF-8 in the requested segment are refused. Binary detection is limited. The plugin checks only the requested part.
- A cursor works once, in the original live session, for 10 minutes. The reader retains at most 16 active entries per session. Reopen the file after a change, restart or expiry. Previous cursors cannot be restored.
- Both modes go through the DSH tool pipeline. Program mode uses the Host's `run_code` entry to call this tool. If disabled or denied, check the workspace and the policy for `lx_read_text`. The plugin does not grant itself permission. It depends on the Host's file version and path checks. Use trusted workspaces. Concurrent path swaps and hard-linked aliases cannot be fully ruled out.
- The plugin makes no independent network calls. The Web panel uses DSH’s own command channel. Manual readings are logged as command results and require no model completion. When the agent uses the tool, its results may enter model context. Avoid sensitive files. Only an explicit language preference is persisted by this plugin. If storage is unavailable, the switch lasts for the current activation.
- To remove, disable and uninstall `lx-byte-selvedge` from Plugins. The CLI equivalent for the Web profile is `dsh plugin --profile web remove lx-byte-selvedge`. Restart if prompted. The local language setting and existing DSH history may remain.

## 简体中文

**在同一行内接着读。** 每次只读取一段，适合压缩后的 JSON、超长日志和没有换行的文本。保留 DSH 原有的 `read` 工具。

### 安装与首次使用

本包支持 Windows 上的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `.tgz` 文件，无需解压。

1. 在 DSH「插件」页选择「安装第三方插件」，填入宿主所在电脑上的安装包绝对路径，确认包名 `lx-byte-selvedge` 并启用。若提示重启，请重启对应配置。
2. 打开本地项目，发送 `/lxread help`。Web 输入框上方会出现面板，新会话也可用。点击「简体中文」，输入项目相对路径，选择「打开」，再点「下一段」。关闭面板只隐藏显示，「停止」才清除手动进度。首次使用默认英文，也可以用 `/lxread zh-CN` 和 `/lxread en` 切换。
3. 把下方示例替换为项目里的文件相对路径。路径有空格也不用加引号。每次输入一条命令。

```text
/lxread open 日志/分析记录 01.json
/lxread next
/lxread stop
```

第一段从第 0 字节开始，显示区间含起点、不含终点。需要时继续输入 `/lxread next`，看到“已读完”即可停止。`/lxread stop` 清掉手动续读位置，已经进入会话的内容仍会保留。重新选择文件会清除旧位置，即使打开新文件失败也不会跳回旧文件。

### 让助手代读

可以说“用 lx_read_text 只读日志/记录.json 的前 2000 字节”。要继续时说“沿用刚才的文件和游标，只读下一段”。接口参数 `file_path` 填工作区相对路径，`max_bytes` 默认 4096，范围 4 至 16384。下一次传入原路径和上次 `next_cursor` 对应的 `cursor`。`done` 为真表示已读完。手动命令的位置和助手使用的游标分开管理。

### 限制与恢复

- 仅适用于当前本地项目的普通 UTF-8 文件。遇到绝对路径、上级目录、链接、远程主机、目录、空字节或本段无效编码会拒绝。仅检查所读片段，无法提前认定整份文件都是文本。
- 遇到多字节字符时可能提前几字节收尾，保证 UTF-8 码点完整。组合字符或 JSON 结构仍可能跨段。游标仅限原会话单次使用，10 分钟过期，每会话最多 16 个。文件变更、重启或过期后请重新打开。
- 命令和助手都通过 DSH 工具管线。程序化模式经宿主的 `run_code` 调用读取工具。拒绝时检查工作区和 `lx_read_text` 的权限。插件不会自行提权。依赖宿主返回的文件版本和路径信息，不能排除所有并发目录替换或硬链接别名，请只在可信项目使用。
- 插件不独立发起网络请求，Web 面板使用 DSH 的命令通道。直接操作无需模型生成，DSH 会将内容保留为命令结果。让助手调用工具时，结果可能进入模型上下文。请勿读取敏感资料。插件只持久化主动选择的语言。存储不可用时，本次启用期间仍可切换。
- 在插件页停用再卸载 `lx-byte-selvedge`，按提示重启。原文件不受影响，本地语言设置和既有会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
