# LXOutputMargin · Output headroom / 回复长度余量

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-output-margin-0.3.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-output-margin/README.md) · [All plugins / 全部插件](../README.md)

## English

Estimate whether a planned reply fits the remaining context and an output cap. Enter a token target. Optionally add the window and output cap separated by |.

Send `/lxroom help` in a local session. Replace example inputs with your own.

```text
/lxroom plan 4096 | 32000 | 8192
```

![Instructions in DSH Web](screenshots/lx-output-margin/help-en.png)

A 4,096-token reply is checked against a 32,000-token window and an 8,192-token cap.

![Output headroom in DSH Web](screenshots/lx-output-margin/en.png)

Enter 1–999,999,999 for each value. Manual values take priority. Otherwise uses the last matching route metadata and request cap. The DSH meter is an estimate. Later tools, reasoning and adapter defaults may reduce the space available. No route changes. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

按当前估计占用、上下文窗口、模型上限和目标长度计算回复余量与所需腾空量。输入目标 token 数。可在后面用 | 分隔，补充窗口大小和单次输出上限。

在本地会话输入 `/lxroom help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxroom plan 4096 | 32000 | 8192
```

![插件用法](screenshots/lx-output-margin/help-zh-CN.png)

按 32,000 的窗口和 8,192 的单次上限核对 4,096 个 token 的回复目标。

![回复长度余量实装效果](screenshots/lx-output-margin/zh-CN.png)

每项取 1 至 999,999,999。优先使用手填值，缺项时参考与当前路由一致的最近记录。DSH 计量为估算，后续工具、推理和适配器默认设置都可能影响可用空间。不改变路由。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
