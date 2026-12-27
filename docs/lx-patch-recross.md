# LXPatchRecross · Patch revision review / 两版补丁复核

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-patch-recross-0.3.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-patch-recross/README.md) · [All plugins / 全部插件](../README.md)

## English

Compare two patch revisions by changed lines and separate moved edits from additions and withdrawals. Enter two unified diffs in revision order. File names and counts are shown without the patch content.

Send `/lxpatchsets help` in a local session. Replace example inputs with your own.

```text
/lxpatchsets compare v1.diff | v2.diff
```

![Instructions in DSH Web](screenshots/lx-patch-recross/help-en.png)

The second patch moves one change, edits a second file and drops a third.

![Patch revision review in DSH Web](screenshots/lx-patch-recross/en.png)

Up to 2 MiB, 500 paths, 500 hunks and 70,000 lines per UTF-8 patch. Compares ordered edits, ignoring unchanged context. Binary and metadata-only entries require manual review. No rename inference. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

按文件和增删内容比较两份统一差异，区分新增、撤回、只变位置与实质变动。按先后顺序输入两份统一差异，仅展示路径与统计，不显示补丁正文。

在本地会话输入 `/lxpatchsets help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxpatchsets compare v1.diff | v2.diff
```

![插件用法](screenshots/lx-patch-recross/help-zh-CN.png)

第二版中一处改动仅移位，一处内容变化，另有文件撤回。

![两版补丁复核实装效果](screenshots/lx-patch-recross/zh-CN.png)

两份 UTF-8 补丁各限 2 MiB、500 个路径、500 段和 7 万行。按顺序核对增删内容，忽略未改动上下文。二进制与只有元数据的条目需人工核对。不推测重命名。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
