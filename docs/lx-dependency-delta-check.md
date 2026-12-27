# LXDependencyDeltaCheck · Manifest review / 依赖与脚本变更审阅

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-dependency-delta-check-0.4.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-dependency-delta-check/README.md) · [All plugins / 全部插件](../README.md)

## English

Inspect changed dependency groups, sources and lifecycle scripts without printing commands or URLs. Compare the declared manifests in base and proposed order. Look into source changes before installing packages.

Send `/lxmanifest help` in a local session. Replace example inputs with your own.

```text
/lxmanifest compare base/package.json | next/package.json
```

![Instructions in DSH Web](screenshots/lx-dependency-delta-check/help-en.png)

Compare the same package on each side. Open the originals to inspect exact scripts and source addresses. The report deliberately omits them.

An example dependency changes its source and group. The report also counts script changes while hiding commands.

![Manifest review in DSH Web](screenshots/lx-dependency-delta-check/en.png)

Up to 1 MiB each. Direct declarations only. Does not resolve versions, execute scripts or inspect the lockfile. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

对照两版 package.json，分辨依赖增删、分组迁移、来源类型和脚本变动，隐藏命令与地址。按基准版、拟合入版的顺序输入依赖清单。安装前核对来源变化。

在本地会话输入 `/lxmanifest help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxmanifest compare base/package.json | next/package.json
```

![插件用法](screenshots/lx-dependency-delta-check/help-zh-CN.png)

对比同一项目的两个版本。精确脚本和来源地址需打开原件核对，报告会隐藏这些内容。

一项依赖同时改变分组和来源。报告还列出脚本变化，但不显示命令内容。

![依赖与脚本变更审阅实装效果](screenshots/lx-dependency-delta-check/zh-CN.png)

每份最多 1 MiB，仅查直接声明。不解析实际安装版本，不执行脚本，不读取锁文件。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
