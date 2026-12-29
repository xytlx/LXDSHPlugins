# LXLocaleStitch · Translation key parity / 双语资源缺项核对

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-locale-stitch-0.4.1.tgz) · [Full instructions / 安装与卸载](../packages/lx-locale-stitch/README.md) · [All plugins / 全部插件](../README.md)

## English

Check two JSON translations for missing keys, type mismatches, blank strings and changed placeholders. Enter the reference first. Paths use JSON Pointer escaping and array indices start at zero.

Send `/lxlocales help` in a local session. Replace example inputs with your own.

```text
/lxlocales compare en.json | zh-CN.json
```

![Instructions in DSH Web](screenshots/lx-locale-stitch/help-en.png)

The translation loses a repeated placeholder and changes one value type, while a named reorder is allowed.

![Translation key parity in DSH Web](screenshots/lx-locale-stitch/en.png)

Up to 2 MiB per UTF-8 file, 60,000 entries and 64 levels. Checks simple braces, double braces and common printf formats. Repeated JSON keys resolve to the last value. Does not judge wording or full ICU syntax. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

对照两个 JSON 语言包，定位缺键、值类型、空串及占位符数量差异。先填基准文件。路径使用 JSON Pointer 转义，数组下标从零起。

在本地会话输入 `/lxlocales help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxlocales compare en.json | zh-CN.json
```

![插件用法](screenshots/lx-locale-stitch/help-zh-CN.png)

译文丢失一次重复占位符，并改变一项类型。允许命名占位符换序。

![双语资源缺项核对实装效果](screenshots/lx-locale-stitch/zh-CN.png)

UTF-8 文件各限 2 MiB，共限 6 万项、64 层。核对简单花括号、双花括号与常用 printf 格式。重复键按末值处理。不评价译文质量，不完整解析 ICU。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
