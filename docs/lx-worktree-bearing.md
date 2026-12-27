# LXWorktreeBearing · Worktree ownership / 工作树归属核对

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-worktree-bearing-0.3.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-worktree-bearing/README.md) · [All plugins / 全部插件](../README.md)

## English

Map a path to the deepest matching worktree in a saved listing and identify branch, lock and prune flags. Save git worktree list --porcelain. A target path is used as comparison text only.

Send `/lxworktrees help` in a local session. Replace example inputs with your own.

```text
/lxworktrees locate trees.txt | D:/projects/paper/plot.js
```

![Instructions in DSH Web](screenshots/lx-worktree-bearing/help-en.png)

A nested worktree is a closer match than its parent. Its branch is locked.

![Worktree ownership in DSH Web](screenshots/lx-worktree-bearing/en.png)

UTF-8 list up to 1 MiB and 2,048 worktrees. Drive-letter paths ignore case. POSIX paths preserve case. No UNC, symlink or live branch resolution. Use sanitized paths. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

将工作树列表快照与目标路径按目录边界核对，列出命中的分支及锁定、游离或可清理状态。另存 git worktree list --porcelain 的输出。目标路径仅用作比对文本。

在本地会话输入 `/lxworktrees help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxworktrees locate trees.txt | D:/projects/paper/plot.js
```

![插件用法](screenshots/lx-worktree-bearing/help-zh-CN.png)

路径命中两级目录，更深的工作树已锁定。

![工作树归属核对实装效果](screenshots/lx-worktree-bearing/zh-CN.png)

清单限 UTF-8、1 MiB、2,048 个工作树。盘符路径忽略大小写，POSIX 路径区分大小写。不解析 UNC、符号链接或实时分支。请先去除敏感路径。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
