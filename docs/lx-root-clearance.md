# LXRootClearance · Install folder check / 安装目录重叠预警

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.2.0/lx-root-clearance-0.1.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-root-clearance/README.md) · [All plugins / 全部插件](../README.md)

## English

Check whether the project or DSH data folder sits inside an installation directory. Leave blank for the desktop Host or enter an absolute install folder. No files are moved.

Send `/lxroots help` in a local session. Replace example inputs with your own.

```text
/lxroots check "D:/Apps/Harness"
```

![Instructions in DSH Web](screenshots/lx-root-clearance/help-en.png)

An example installation folder is checked without moving any data.

![Install folder check in DSH Web](screenshots/lx-root-clearance/en.png)

Compares normalized path components. Desktop executable location is a suggestion. Explicit DSH_HOME is checked when available. Junctions, filesystem aliases and updater behavior cannot be determined from paths alone. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

检查工作区和数据目录与安装目录的层级关系。桌面宿主可留空，或输入完整安装目录。仅核对位置，不移动文件。

在本地会话输入 `/lxroots help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxroots check "D:/Apps/Harness"
```

![插件用法](screenshots/lx-root-clearance/help-zh-CN.png)

对示例安装目录进行层级核对，没有移动数据。

![安装目录重叠预警实装效果](screenshots/lx-root-clearance/zh-CN.png)

按规范化的路径层级核对。桌面程序位置仅为推断。可用时核对显式 DSH_HOME。路径比较无法识别所有联接、别名和实际更新行为。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
