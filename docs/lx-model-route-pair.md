# LXModelRoutePair · Model route check / 当前与默认模型核对

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-model-route-pair-0.1.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-model-route-pair/README.md) · [All plugins / 全部插件](../README.md)

## English

Compare the active session model and provider with the current DSH defaults. Check whether a model switch reached this session. Only the model and provider identifiers are compared.

Send `/lxroute help` in a local session. Replace example inputs with your own.

```text
/lxroute check
```

![Instructions in DSH Web](screenshots/lx-model-route-pair/help-en.png)

The session and defaults use the same local test provider and model.

![Model route check in DSH Web](screenshots/lx-model-route-pair/en.png)

Reads the selected provider and model identifiers from the session and DSH defaults. Conceals URLs and suspicious identifiers. Names can still be private. No API call, credential inspection, model switch, connectivity check or verification of the upstream backend. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

并列比对当前与默认的提供方、模型及差异。检查切换模型后本会话是否跟随。仅比较模型与提供方标识。

在本地会话输入 `/lxroute help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxroute check
```

![插件用法](screenshots/lx-model-route-pair/help-zh-CN.png)

该会话和默认设置使用同一组本地测试提供方与模型名。

![当前与默认模型核对实装效果](screenshots/lx-model-route-pair/zh-CN.png)

从会话和 DSH 默认配置读取提供方与模型名，隐藏网址和可疑标识。自定义名称也可能涉及隐私。不发请求、不读凭证、不切换模型，不验证网络连通性或实际后端。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
