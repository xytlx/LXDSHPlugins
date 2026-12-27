# LXImageEviction · Offloaded image locator / 历史图片卸载定位

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-image-eviction-0.3.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-image-eviction/README.md) · [All plugins / 全部插件](../README.md)

## English

Trace recorded image offloads to the original event, turn and image index. Read the one-based image number before deciding which image to attach again.

Send `/lxoffload help` in a local session. Replace example inputs with your own.

```text
/lxoffload locate
```

![Instructions in DSH Web](screenshots/lx-image-eviction/help-en.png)

The offload points back to the first image in a specific message.

![Offloaded image locator in DSH Web](screenshots/lx-image-eviction/en.png)

Only the last 2,048 events in this session, excluding an inherited prefix. Checks up to 30,000 image references. An event outside the sample has an unknown turn. No image bytes are opened or restored. This is a history report, not a live check of provider access. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

关联图片卸载事件与原消息序号，按轮次和图片序号给出需复核的位置。按从 1 开始的图片序号核对，再决定是否需要重新附图。

在本地会话输入 `/lxoffload help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxoffload locate
```

![插件用法](screenshots/lx-image-eviction/help-zh-CN.png)

卸载事件指向某条原始消息的第 1 张图。

![历史图片卸载定位实装效果](screenshots/lx-image-eviction/zh-CN.png)

限本会话最近 2,048 条事件，排除分支继承记录。核对最多 30,000 条图片引用。范围之外的事件标为回合未知。不打开或恢复图片字节，不能据历史记录断言服务商当前可见性。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
