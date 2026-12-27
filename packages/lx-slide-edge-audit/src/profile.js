// Generated from tooling/panels.json
export default {
  "id": "lx-slide-edge-audit",
  "identity": "LXSlideEdgeAudit",
  "version": "0.4.0",
  "command": "lxedges",
  "title": [
    "Slide boundary checks",
    "幻灯片越界检查"
  ],
  "heading": [
    "Slide boundary checks help",
    "幻灯片越界检查用法"
  ],
  "action": [
    "Check bounds",
    "检查边界"
  ],
  "verb": "audit",
  "hint": [
    "Presentation",
    "演示文稿"
  ],
  "intro": [
    "Find off-slide and partially clipped objects using saved presentation geometry.",
    "按页面尺寸与对象坐标定位越界及完全离开画布的对象，对无法可靠推断的变换单独计数。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#50577d",
  "path": "M3 5h15v14H3zM12 9h10v6H12zM6 9v6",
  "detail": [
    "Use the slide position and object ID to inspect the source. Verify rotated, inherited or unsupported geometry by hand.",
    "按幻灯片序号和对象编号复核。旋转、继承及无法确定的几何信息需手工判断。"
  ],
  "limits": [
    "Up to 20 MiB PPTX. Axis-aligned frames only. Does not measure glyphs, shadows or the rendered crop.",
    "PPTX 限 20 MiB，仅测量与坐标轴对齐的边框。不测量字形、阴影或最终渲染裁剪。"
  ],
  "example": "deck.pptx",
  "files": true,
  "tool": "lx_slide_edge_audit",
  "shared": [
    "limits",
    "office-zip",
    "office-xml",
    "office-parts"
  ],
  "guide": [
    [
      "S2 #8 means object ID 8 on the second slide in presentation order. Unknown geometry requires visual inspection."
    ],
    [
      "S2 #8 表示按演示顺序第 2 页中编号为 8 的对象。几何未知的对象请手工核对。"
    ]
  ]
}
