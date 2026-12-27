# LXSnapshotWeight · Untracked file sizes / 未跟踪文件体积排行

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-snapshot-weight-0.3.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-snapshot-weight/README.md) · [All plugins / 全部插件](../README.md)

## English

Rank the sizes of listed untracked files and summarize their shares by top-level folder. Supply one project-relative path per line. Only metadata is read for listed files.

Send `/lxweights help` in a local session. Replace example inputs with your own.

```text
/lxweights rank untracked.txt
```

![Instructions in DSH Web](screenshots/lx-snapshot-weight/help-en.png)

An output folder dominates the list. Missing and repeated paths are counted separately.

![Untracked file sizes in DSH Web](screenshots/lx-snapshot-weight/en.png)

UTF-8 list up to 256 KiB and 240 paths. Exact repeated paths count once. No directory walk or physical disk accounting. Missing, linked or inaccessible files are excluded. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

按给定未跟踪文件清单在项目内逐个核对大小，按目录汇总体积与占比。清单每行填写一个项目内相对路径。对所列文件仅读取元数据。

在本地会话输入 `/lxweights help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxweights rank untracked.txt
```

![插件用法](screenshots/lx-snapshot-weight/help-zh-CN.png)

输出目录占用最多，另列重复项与不可用项。

![未跟踪文件体积排行实装效果](screenshots/lx-snapshot-weight/zh-CN.png)

清单限 UTF-8、256 KiB、240 个路径。相同路径只计一次。不遍历目录，不计算磁盘实际占用。缺失、经过链接或无法访问的文件不计入。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
