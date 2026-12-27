# LXDeliverableStamp · File change receipt / 交付文件变化核验

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-deliverable-stamp-0.3.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-deliverable-stamp/README.md) · [All plugins / 全部插件](../README.md)

## English

Compare selected deliverables against a file receipt saved only for this session. Check a list separated by |, then save it. Check the same list again to compare.

Send `/lxreceipt help` in a local session. Replace example inputs with your own.

```text
/lxreceipt check report.md | plot.png
/lxreceipt save    # Save checked files
/lxreceipt clear    # Clear receipt
```

![Instructions in DSH Web](screenshots/lx-deliverable-stamp/help-en.png)

The report changed without changing its byte count. The image still matches the saved receipt.

![File change receipt in DSH Web](screenshots/lx-deliverable-stamp/en.png)

Up to 12 files, 8 MiB each and 48 MiB combined. Save replaces the baseline with the last complete manual check. Compare only the files explicitly listed. A file omitted from the list is unchecked. Missing files, denied access and size limits all require review. Agent calls can check explicitly named files but cannot inspect or change a manual receipt. Hashes detect differences without establishing authenticity. Only the language preference persists. Full SHA-256 hashes and paths stay in memory for the current session. Clear the receipt when done. A displayed or logged report may remain in DSH.

## 简体中文

为明确指定的一批文件建立会话内内容摘要，复查缺件和变动。用 | 分隔文件。先检查并保存本次清单，交付时再检查同一组文件。

在本地会话输入 `/lxreceipt help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxreceipt check report.md | plot.png
/lxreceipt save    # 保存本次清单
/lxreceipt clear    # 清除清单
```

![插件用法](screenshots/lx-deliverable-stamp/help-zh-CN.png)

报告的字节数没变，内容却被替换了。图片与保存清单一致。

![交付文件变化核验实装效果](screenshots/lx-deliverable-stamp/zh-CN.png)

最多 12 份，每份 8 MiB，总量 48 MiB。保存会用最近一次完整的手动检查覆盖基线。只复查明确列出的路径，未列出的旧文件标为未检查。文件缺失、权限不足、超限均需复核。助手调用只核验指定文件，不能查看或改动手动清单。摘要只判断是否变化，不证明文件来源。仅持久保存语言偏好。完整 SHA-256 与文件路径仅在本会话内存中保留，用毕可清除。DSH 中已展示或记录的报告可能保留。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
