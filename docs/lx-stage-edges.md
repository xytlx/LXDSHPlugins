# LXStageEdges · Staging boundary review / 提交遗漏核对

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-stage-edges-0.4.1.tgz) · [Full instructions / 安装与卸载](../packages/lx-stage-edges/README.md) · [All plugins / 全部插件](../README.md)

## English

Separate partially staged paths, unresolved conflicts and untracked files in a saved Git status list. Save the porcelain v1 output as UTF-8 text and keep both status columns.

Send `/lxstage help` in a local session. Replace example inputs with your own.

```text
/lxstage review status.txt
```

![Instructions in DSH Web](screenshots/lx-stage-edges/help-en.png)

One file has further edits after staging, one is unresolved and two are untracked.

![Staging boundary review in DSH Web](screenshots/lx-stage-edges/en.png)

Up to 1 MiB and 20,000 lines. No NUL separation or v2 records. Only the saved snapshot is checked. Shows up to 20 paths in review order. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

解析 git status --porcelain=v1 的文本快照，标记半暂存、冲突、未跟踪与纯暂存文件。将 porcelain v1 输出另存为 UTF-8 文本，保留两列状态与行首空格。

在本地会话输入 `/lxstage help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxstage review status.txt
```

![插件用法](screenshots/lx-stage-edges/help-zh-CN.png)

一个文件暂存后又被修改，另有一处冲突和两个未跟踪文件。

![提交遗漏核对实装效果](screenshots/lx-stage-edges/zh-CN.png)

限 1 MiB、2 万行。不支持空字符分隔或 v2。只检查保存的快照，按核对优先级显示 20 个路径。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
