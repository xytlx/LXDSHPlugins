# LXFocusCropSheet · Screenshot focus sheets / 超限长截图重点导出

[Download / 下载 lx-focus-crop-sheet-0.5.0.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-focus-crop-sheet-0.5.0.tgz)

Windows · DSH Web 0.3.0-rc.5 / 0.4.0-rc.1

Select regions, mask sensitive areas and group image exports by measured payload.
Choose a PNG or JPEG and drag on it. Switch to Mask to cover pixels. The limit is Base64 bytes, excluding request headers. Inspect every export.

1. Install the original .tgz by absolute path in Plugins. Enable it and restart when prompted.
2. Open a local project and send /lxshotcrop help. Choose Try example, then Edit input to inspect the format. Clear before using your own data.
3. Load or paste the input below, modify values and run. Copy selected rows or export a new ZIP. Review every result before sharing.

Use images up to 24 megapixels. The example simulates encoded lengths. Draw and export a local PNG or JPEG for actual crops.

First use is English. Select English or 简体中文, or use /lxshotcrop zh-CN or /lxshotcrop en. Only language is retained by the plugin. DSH may save commands. File processing is local. No independent network calls or automatic changes to the source. If input fails, check types and limits. Disable and uninstall from Plugins to remove it. Previous downloads remain.

## 简体中文

圈选长截图重点区域，添加实色遮挡，按实际编码体积分批导出。选 PNG 或 JPEG 后拖动圈选，切换到遮挡可覆盖像素。上限为 Base64 字节，不含请求头。发送前检查导出图。

1. 插件页用原始 .tgz 绝对路径安装，启用后按提示重启。
2. 在本地项目会话发送 /lxshotcrop help，点「试用示例」和「编辑输入」了解格式。导入自己的文件前请清空示例。
3. 参照下方数据填入或导入内容，修改后运行。可复制条目或导出 ZIP，分享前检查内容。

请选择不超过 2400 万像素的图片。示例模拟编码大小。选取本地图片再框选才会导出实际图片。

首启英文，可手动选择「简体中文」或 English。插件只记住语言，DSH 可能保留命令。文件在本地处理，不独立联网，不自动修改原件。遇错请核对字段和限制。在插件页停用并卸载，已下载文件保留。

## Example input / 输入示例

```json
{
  "limit": 1200000,
  "sizes": [
    235700,
    982000,
    143001
  ]
}
```

[MIT](LICENSE) · Independent community plugin / 独立社区插件
