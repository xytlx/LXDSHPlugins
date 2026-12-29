# LXBranchRetention · Branch retention review / 分支清理前核对

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-branch-retention-0.4.1.tgz) · [Full instructions / 安装与卸载](../packages/lx-branch-retention/README.md) · [All plugins / 全部插件](../README.md)

## English

Review branch retention reasons before removing a worktree or branch. Export a tab-separated inventory as shown in Help. Check upstream and worktree status first. Paths are hidden.

Send `/lxbranches help` in a local session. Replace example inputs with your own.

```text
/lxbranches review branches.tsv
```

![Instructions in DSH Web](screenshots/lx-branch-retention/help-en.png)

In a UTF-8 terminal save git branch --format="%(HEAD)%09%(refname:short)%09%(upstream:short)%09%(upstream:track,nobracket)%09%(worktreepath)" > branches.tsv. Use English tracking labels. No header row.

The current branch, another worktree and a branch ahead of upstream are distinguished from a synchronized candidate.

![Branch retention review in DSH Web](screenshots/lx-branch-retention/en.png)

Up to 1 MiB. English track labels or the documented fields. A synced branch is only a review candidate. Nothing is deleted. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

检查 Git 分支清单的上游、领先落后、当前分支和工作树占用，逐项给出保留依据。按帮助示例导出制表符分隔的清单。优先核对上游与工作树占用。结果隐藏工作树路径。

在本地会话输入 `/lxbranches help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxbranches review branches.tsv
```

![插件用法](screenshots/lx-branch-retention/help-zh-CN.png)

使用 UTF-8 终端保存 git branch --format="%(HEAD)%09%(refname:short)%09%(upstream:short)%09%(upstream:track,nobracket)%09%(worktreepath)" > branches.tsv。用英文跟踪状态，不加表头。

区分当前分支、其他工作树占用和领先上游，单列可复核的同步分支。

![分支清理前核对实装效果](screenshots/lx-branch-retention/zh-CN.png)

最多 1 MiB，使用英文跟踪状态或文档字段。已同步的分支仅供人工复核，不执行删除。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
