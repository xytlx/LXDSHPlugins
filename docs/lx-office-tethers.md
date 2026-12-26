# LXOfficeTethers · Office link dependencies / 办公文件外链与缺件

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.2.0/lx-office-tethers-0.2.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-office-tethers/README.md) · [All plugins / 全部插件](../README.md)

## English

Separate missing Office parts, linked media and ordinary hyperlinks without opening any external target. Enter an Office file. Each finding points to the source part and relationship ID.

Send `/lxooxml help` in a local session. Replace example inputs with your own.

```text
/lxooxml inspect report.docx
```

![Instructions in DSH Web](screenshots/lx-office-tethers/help-en.png)

One Word image is missing, another is linked externally and a third relationship is a normal hyperlink.

![Office link dependencies in DSH Web](screenshots/lx-office-tethers/en.png)

Up to 60,000 relationships. Validates relationship targets against the ZIP inventory. External links are counted by type, without resolving URLs or displaying target strings. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

检查 DOCX、PPTX、XLSX 内部关系，区分缺失部件、外链媒体及普通超链接。输入办公文件。按部件名和关系编号定位问题。

在本地会话输入 `/lxooxml help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxooxml inspect report.docx
```

![插件用法](screenshots/lx-office-tethers/help-zh-CN.png)

Word 文档缺一张内部图片，另有一张外链图片和一条普通超链接。

![办公文件外链与缺件实装效果](screenshots/lx-office-tethers/zh-CN.png)

最多 6 万条关系。按归档清单核对内部目标。外链按类型统计，不访问网址，也不输出目标字符串。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
