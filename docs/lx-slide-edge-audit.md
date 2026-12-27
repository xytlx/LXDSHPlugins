# LXSlideEdgeAudit · Slide boundary checks / 幻灯片越界检查

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-slide-edge-audit-0.4.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-slide-edge-audit/README.md) · [All plugins / 全部插件](../README.md)

## English

Find off-slide and partially clipped objects using saved presentation geometry. Use the slide position and object ID to inspect the source. Verify rotated, inherited or unsupported geometry by hand.

Send `/lxedges help` in a local session. Replace example inputs with your own.

```text
/lxedges audit deck.pptx
```

![Instructions in DSH Web](screenshots/lx-slide-edge-audit/help-en.png)

S2 #8 means object ID 8 on the second slide in presentation order. Unknown geometry requires visual inspection.

The deck contains a shape crossing the right edge and another completely outside. Rotated frames stay unclassified.

![Slide boundary checks in DSH Web](screenshots/lx-slide-edge-audit/en.png)

Up to 20 MiB PPTX. Axis-aligned frames only. Does not measure glyphs, shadows or the rendered crop. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

按页面尺寸与对象坐标定位越界及完全离开画布的对象，对无法可靠推断的变换单独计数。按幻灯片序号和对象编号复核。旋转、继承及无法确定的几何信息需手工判断。

在本地会话输入 `/lxedges help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxedges audit deck.pptx
```

![插件用法](screenshots/lx-slide-edge-audit/help-zh-CN.png)

S2 #8 表示按演示顺序第 2 页中编号为 8 的对象。几何未知的对象请手工核对。

一处形状越过右边界，一处完全离开画布。旋转对象保留为待核查。

![幻灯片越界检查实装效果](screenshots/lx-slide-edge-audit/zh-CN.png)

PPTX 限 20 MiB，仅测量与坐标轴对齐的边框。不测量字形、阴影或最终渲染裁剪。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
