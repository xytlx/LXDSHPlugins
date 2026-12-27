# LXExemptionShelf · Version exemption inventory / 插件版本豁免清点

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-exemption-shelf-0.3.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-exemption-shelf/README.md) · [All plugins / 全部插件](../README.md)

## English

Compare saved plugin version exemptions with the versions found in the current DSH profile. Review package and DSH version pairs. Nothing is granted, revoked or updated.

Send `/lxexemptions help` in a local session. Replace example inputs with your own.

```text
/lxexemptions list
```

![Instructions in DSH Web](screenshots/lx-exemption-shelf/help-en.png)

Three sample records for an earlier Host version show one matching package version, one version change and one missing package.

![Version exemption inventory in DSH Web](screenshots/lx-exemption-shelf/en.png)

Shows up to 16 version pairs reported by the plugin manager. Hidden or unavailable records are not inferred. Matching versions say nothing about compatibility or security. Warning details and installation URLs are not shown. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

只读比对当前配置的版本豁免与已安装包，标明精确匹配、版本已变和未见安装。按包版本和宿主版本逐对核对。不会授予、撤销豁免或更新插件。

在本地会话输入 `/lxexemptions help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxexemptions list
```

![插件用法](screenshots/lx-exemption-shelf/help-zh-CN.png)

三条旧版宿主的合成记录分别对应包版本吻合、版本变化和未见安装。

![插件版本豁免清点实装效果](screenshots/lx-exemption-shelf/zh-CN.png)

从插件管理服务返回的数据中最多展示 16 对版本。不可见记录不推断。命中包版本不代表兼容或安全，不展示告警正文和安装地址。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
