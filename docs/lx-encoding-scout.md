# LXEncodingScout · Encoding and line endings / 文本编码与换行诊断

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-encoding-scout-0.1.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-encoding-scout/README.md) · [All plugins / 全部插件](../README.md)

## English

Detect invalid byte sequences, mixed line endings and replacement characters before text import. Check a local file before choosing an encoding. Byte offsets start at zero.

Send `/lxencoding help` in a local session. Replace example inputs with your own.

```text
/lxencoding check measurements.txt
```

![Instructions in DSH Web](screenshots/lx-encoding-scout/help-en.png)

A UTF-8 file has mixed line endings and one replacement character.

![Encoding and line endings in DSH Web](screenshots/lx-encoding-scout/en.png)

Up to 4 MiB. Tests UTF-8 and BOM-marked UTF-16. A first invalid sequence is reported by starting byte offset. A UTF-32 BOM is identified without decoding. Valid bytes alone cannot prove the original encoding. No conversion or file writes. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

识别 UTF-8、BOM、异常字节、混合换行和替换字符。选择编码前先检查本地文件。字节位置从 0 起算。

在本地会话输入 `/lxencoding help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxencoding check measurements.txt
```

![插件用法](screenshots/lx-encoding-scout/help-zh-CN.png)

样例 UTF-8 文件含混合换行和一个替换字符。

![文本编码与换行诊断实装效果](screenshots/lx-encoding-scout/zh-CN.png)

上限 4 MiB。严格检查 UTF-8 和有 BOM 的 UTF-16。无效序列标注首个异常序列起始字节。UTF-32 仅识别 BOM。字节有效不能证明原始编码，不转码、不覆盖文件。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
