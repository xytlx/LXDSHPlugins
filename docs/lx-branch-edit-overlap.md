# LXBranchEditOverlap · Branch edit overlap / 分支改动交集

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-branch-edit-overlap-0.4.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-branch-edit-overlap/README.md) · [All plugins / 全部插件](../README.md)

## English

Compare changed original lines and insertion points between two branches. Export complete patches from the same base. Use common line ranges and boundary insertions to choose review order.

Send `/lxintersect help` in a local session. Replace example inputs with your own.

```text
/lxintersect compare left.diff | right.diff
```

![Instructions in DSH Web](screenshots/lx-branch-edit-overlap/help-en.png)

Compare git diff BASE LEFT and git diff BASE RIGHT saved in separate UTF-8 files. An insertion at an edge needs review even without common deleted lines.

Two branches touch three shared files. The actual edits include an overlap, a shared insertion and disjoint lines.

![Branch edit overlap in DSH Web](screenshots/lx-branch-edit-overlap/en.png)

Up to 2 MiB per unified diff. Reports textual overlap only. No merge or conflict guarantee. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

在同一基准的两份 Git 补丁中找出重叠原行和同位插入，区分仅同文件与真正交叠。从同一基线导出完整补丁。根据相交的原行与边界插入决定评审顺序。

在本地会话输入 `/lxintersect help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxintersect compare left.diff | right.diff
```

![插件用法](screenshots/lx-branch-edit-overlap/help-zh-CN.png)

将 git diff BASE LEFT 和 git diff BASE RIGHT 分别保存为 UTF-8 文件。边界插入即使没有共同删除行也值得复核。

两个分支改动三个相同文件，分别出现原行重叠、同位插入和互不相交的情况。

![分支改动交集实装效果](screenshots/lx-branch-edit-overlap/zh-CN.png)

每份统一差异限 2 MiB。仅报告文本交集，不合并，也无法保证是否冲突。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
