# LXReproCaseKit · Reproduction brief kit / 问题复现材料包

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-repro-case-kit-0.4.1.tgz) · [Full instructions / 安装与卸载](../packages/lx-repro-case-kit/README.md) · [All plugins / 全部插件](../README.md)

## English

Separate intermittent results from one-factor differences in reproduction trials. Use a result column with pass or fail and one column per condition. Repeat matched conditions. Do not include a unique run ID.

Send `/lxrepro help` in a local session. Replace example inputs with your own.

```text
/lxrepro compare runs.tsv
```

![Instructions in DSH Web](screenshots/lx-repro-case-kit/help-en.png)

Example header and rows in CSV order — version,os,result then v1,win,pass and v2,win,fail. The first record is the header.
In the DSH skill chooser, select lx-repro-case-kit to request the companion workflow. This optional action can send context to your configured model. The local check works independently.

The same configuration produces both pass and fail. A separate pair differs only by version and is marked as a lead.

![Reproduction brief kit in DSH Web](screenshots/lx-repro-case-kit/en.png)

CSV or TSV up to 512 KiB, 400 trials and 12 conditions. Observed differences cannot establish a cause. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

提供故障复现技能，按环境条件比较多次测试，定位相同条件下结果不一的记录与仅改变单项的对照组。用 result 列记录 pass 或 fail，每个条件单独一列。相同条件多次记录，不要加入唯一试验编号。

在本地会话输入 `/lxrepro help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxrepro compare runs.tsv
```

![插件用法](screenshots/lx-repro-case-kit/help-zh-CN.png)

CSV 示例的表头为 version,os,result，接下来两行可填 v1,win,pass 和 v2,win,fail。表头记为第 1 条。
在 DSH 技能选择器中选择 lx-repro-case-kit 可调用随附流程。此可选操作可能把上下文发送给配置的模型。本地检查可独立使用。

相同配置出现一过一败，另一对结果只改变版本，因此可作为调查线索。

![问题复现材料包实装效果](screenshots/lx-repro-case-kit/zh-CN.png)

CSV 或 TSV 限 512 KiB、400 次试验和 12 个条件。观察到的差异不能确立因果。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
