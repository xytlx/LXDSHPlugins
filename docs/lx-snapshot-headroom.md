# LXSnapshotHeadroom · Snapshot capacity / 并发快照磁盘容量预演

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-snapshot-headroom-0.5.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-snapshot-headroom/README.md) · [All plugins / 全部插件](../README.md)

## English

Estimate safe concurrency from reserved disk space and a measured snapshot size. Use GiB throughout. Enter current free space, reserve, measured size per session and requested count. Remeasure before each batch.

Send `/lxspaceplan help` in a local session. Replace example inputs with your own.

```text
/lxspaceplan demo
```

![Instructions in DSH Web](screenshots/lx-snapshot-headroom/help-en.png)

Estimate safe concurrency from reserved disk space and a measured snapshot size.

![Snapshot capacity in DSH Web](screenshots/lx-snapshot-headroom/en.png)

Use GiB throughout. Enter current free space, reserve, measured size per session and requested count. Remeasure before each batch. Only language is saved.

## 简体中文

根据实测单次快照和磁盘保留量，预演并发容量缺口及分批顺序。统一用 GiB 输入可用量、保留量、实测单会话增量和计划并发数。每批运行前须复测空间。

在本地会话输入 `/lxspaceplan help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxspaceplan demo
```

![插件用法](screenshots/lx-snapshot-headroom/help-zh-CN.png)

根据实测单次快照和磁盘保留量，预演并发容量缺口及分批顺序。

![并发快照磁盘容量预演实装效果](screenshots/lx-snapshot-headroom/zh-CN.png)

统一用 GiB 输入可用量、保留量、实测单会话增量和计划并发数。每批运行前须复测空间。仅保存语言。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
