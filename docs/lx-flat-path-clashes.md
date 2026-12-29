# LXFlatPathClashes · Flattened name conflicts / 文件汇总重名预演

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-flat-path-clashes-0.4.1.tgz) · [Full instructions / 安装与卸载](../packages/lx-flat-path-clashes/README.md) · [All plugins / 全部插件](../README.md)

## English

Plan a flat folder without overwriting duplicate, reserved or equivalent names. Save one source path per line. Include names already in the destination first. Copy the mapping for review.

Send `/lxflatten help` in a local session. Replace example inputs with your own.

```text
/lxflatten plan paths.txt
```

![Instructions in DSH Web](screenshots/lx-flat-path-clashes/help-en.png)

Copy data gives two plain-text columns in source order. Include existing names in the list first. Check long destination paths separately.

Two folders contain equivalent filenames. A numbered suffix is already taken, so the proposed name skips it.

![Flattened name conflicts in DSH Web](screenshots/lx-flat-path-clashes/en.png)

Up to 200 nonblank paths. Conservative NFC and case folding for Windows. No file copies or disk checks. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

根据路径清单模拟平铺复制，标出大小写、Unicode 和设备名冲突，生成无覆盖候选名。每行一个源路径。已有目标文件名放在最前面，可复制映射复核。

在本地会话输入 `/lxflatten help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxflatten plan paths.txt
```

![插件用法](screenshots/lx-flat-path-clashes/help-zh-CN.png)

复制数据可获得按输入顺序排列的两列纯文本。把目标目录已有名称列在前面，目标完整路径长度需单独检查。

两处文件夹有等价文件名，后续序号也已占用，建议名称会跳过预留的序号。

![文件汇总重名预演实装效果](screenshots/lx-flat-path-clashes/zh-CN.png)

最多 200 条非空记录，按 NFC 与大小写保守检查 Windows 文件名。不复制文件，不探测磁盘。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
