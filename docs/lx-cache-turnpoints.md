# LXCacheTurnpoints · Cache hit drops / 缓存命中突降定位

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-cache-turnpoints-0.3.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-cache-turnpoints/README.md) · [All plugins / 全部插件](../README.md)

## English

Locate the steepest cache-read ratio drop between adjacent replies on the same model route. Read the turn and event of each before-and-after pair. The change is in percentage points.

Send `/lxcacheturn help` in a local session. Replace example inputs with your own.

```text
/lxcacheturn locate
```

![Instructions in DSH Web](screenshots/lx-cache-turnpoints/help-en.png)

Input stays constant while cache reads fall from 80% to 10%.

![Cache hit drops in DSH Web](screenshots/lx-cache-turnpoints/en.png)

Only the last 2,048 own events. Divide cache reads by total input including fresh input and cache writes. A reported total minus output can supply the denominator. Incomplete data or different routes break a pair. A drop does not identify its cause. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

对相同模型相邻的有效输入用量记录计算缓存比例变化，标出最大降幅及发生轮次。对照变化前后的回合与事件编号。差值单位为百分点。

在本地会话输入 `/lxcacheturn help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxcacheturn locate
```

![插件用法](screenshots/lx-cache-turnpoints/help-zh-CN.png)

输入量不变，缓存读取比例从 80% 降至 10%。

![缓存命中突降定位实装效果](screenshots/lx-cache-turnpoints/zh-CN.png)

仅核对本会话最近 2,048 条自身事件。分母为未缓存输入、缓存读写合计，也可由已报总量减输出得到。缺少可靠计数或切换路由时中止比较。下降不代表已知原因。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
