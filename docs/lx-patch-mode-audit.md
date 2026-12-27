# LXPatchModeAudit · Non-text patch changes / 补丁非正文变更核查

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-patch-mode-audit-0.4.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-patch-mode-audit/README.md) · [All plugins / 全部插件](../README.md)

## English

Flag mode changes, submodules, symlinks, renames and binary updates outside the textual diff. Save a Git patch with extended headers. Check every non-text change against the intended commit.

Send `/lxmodes help` in a local session. Replace example inputs with your own.

```text
/lxmodes scan review.diff
```

![Instructions in DSH Web](screenshots/lx-patch-mode-audit/help-en.png)

Export git diff --no-color BASE HEAD > review.diff. A mode entry can represent creation or deletion. Look up the indicated paths before approving.

The patch changes an executable bit, renames a file, updates a binary and adds a symbolic link.

![Non-text patch changes in DSH Web](screenshots/lx-patch-mode-audit/en.png)

Up to 2 MiB and 500 files. No binary decoding or repository access. Only visible metadata is counted. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

从 Git 补丁中提取文件模式、符号链接、子模块、改名和二进制变化，避免只读正文。保存包含扩展头的 Git 补丁，逐一核对非正文改动是否符合提交目的。

在本地会话输入 `/lxmodes help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxmodes scan review.diff
```

![插件用法](screenshots/lx-patch-mode-audit/help-zh-CN.png)

可用 git diff --no-color BASE HEAD > review.diff 导出。模式变化也可能来自新建或删除，批准前核对路径。

同一补丁修改可执行位、改名、更新二进制文件并新增符号链接。

![补丁非正文变更核查实装效果](screenshots/lx-patch-mode-audit/zh-CN.png)

最多 2 MiB、500 个文件。不解码二进制，不访问仓库。仅统计补丁可见的元数据。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
