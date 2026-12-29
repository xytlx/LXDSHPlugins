// Generated from tooling/panels.json
export default {
  "id": "lx-mcp-boot-ledger",
  "identity": "LXMcpBootLedger",
  "title": [
    "MCP startup ledger",
    "MCP 冷启动与常驻开销定位"
  ],
  "intro": [
    "Measure overlapping service startup intervals and separate instructions, catalogs and tool definitions.",
    "按服务拆分 MCP 启动重叠区间、说明、目录和工具定义字节。"
  ],
  "detail": [
    "Use the same clock in seconds. The byte columns show instructions, catalog and loaded definitions. Change one setting and compare the export.",
    "时间使用同一时钟的秒数。字节依次为说明、目录、已加载定义。修改单项后再次导出对比。"
  ],
  "command": "lxmcpcost",
  "n": 105,
  "heading": [
    "MCP startup ledger help",
    "MCP 冷启动与常驻开销定位用法"
  ],
  "path": "M3 5h12v4H3zm6 7h12v4H9zM3 20h18M9 4v16",
  "tone": "#2253a0",
  "states": {
    "recovered": [
      "Recovered",
      "已抢救"
    ],
    "invalid": [
      "Invalid",
      "损坏"
    ],
    "gap": [
      "Gap",
      "不连续"
    ],
    "duplicate": [
      "Duplicate",
      "重复"
    ],
    "verified": [
      "Verified",
      "相符"
    ],
    "missing": [
      "Missing",
      "缺失"
    ],
    "changed": [
      "Changed",
      "内容不同"
    ],
    "extra": [
      "Extra",
      "额外"
    ],
    "matched": [
      "Matched",
      "匹配"
    ],
    "included": [
      "Selected",
      "入选"
    ],
    "same": [
      "Identical",
      "同内容"
    ],
    "collision": [
      "Collision",
      "路径冲突"
    ],
    "conflict": [
      "Conflict",
      "冲突"
    ],
    "copy": [
      "Copy",
      "补件"
    ],
    "stale": [
      "Different",
      "不一致"
    ],
    "present": [
      "Present",
      "已收录"
    ],
    "common": [
      "Shared",
      "通用"
    ],
    "split": [
      "Split",
      "分开"
    ],
    "unknown": [
      "Unknown",
      "未知"
    ],
    "blocked": [
      "Blocked",
      "受限"
    ],
    "removed": [
      "Removed",
      "移除"
    ],
    "upstream": [
      "Upstream",
      "上游"
    ],
    "kept": [
      "Local",
      "本地"
    ],
    "active": [
      "Active",
      "已生效"
    ],
    "busy": [
      "In-use",
      "占用中"
    ],
    "restart": [
      "Restart",
      "待重启"
    ],
    "retry": [
      "Retry",
      "待复核"
    ],
    "review": [
      "Review",
      "人工确认"
    ],
    "done": [
      "Done",
      "已完成"
    ],
    "repeat": [
      "Repeat",
      "连续失败"
    ],
    "single": [
      "Single",
      "单次失败"
    ],
    "measured": [
      "Timed",
      "已计时"
    ],
    "total": [
      "Total",
      "总计"
    ],
    "capacity": [
      "Capacity",
      "容量"
    ],
    "assigned": [
      "Assigned",
      "已归属"
    ],
    "overlap": [
      "Overlap",
      "重叠"
    ],
    "independent": [
      "Separate",
      "独立"
    ],
    "nested": [
      "Absent",
      "缺少嵌套仓"
    ],
    "uninitialized": [
      "Uninitialized",
      "未初始化"
    ],
    "mismatch": [
      "Mismatch",
      "指针不符"
    ],
    "deleted": [
      "Deleted",
      "已删除"
    ],
    "ignored": [
      "Ignored",
      "已忽略"
    ],
    "found": [
      "Found",
      "已找到"
    ],
    "unseen": [
      "Unseen",
      "未检出"
    ],
    "fixed": [
      "Revised",
      "已修订"
    ],
    "ambiguous": [
      "Ambiguous",
      "多处命中"
    ]
  },
  "sample": {
    "servers": [
      {
        "id": "docs",
        "description": "Search the project folder.",
        "start": 0,
        "end": 5,
        "catalog": [
          "search",
          "use"
        ],
        "deferred": 2
      },
      {
        "id": "plots",
        "description": "View station plots.",
        "start": 3,
        "end": 8
      },
      {
        "id": "empty"
      }
    ]
  },
  "verb": "demo",
  "noInput": true,
  "hint": [
    "",
    ""
  ],
  "action": [
    "Run",
    "运行"
  ],
  "version": "0.5.0",
  "retain": [
    "Only language is saved.",
    "仅保存语言。"
  ],
  "limits": [
    "Use the same clock in seconds. The byte columns show instructions, catalog and loaded definitions. Change one setting and compare the export.",
    "时间使用同一时钟的秒数。字节依次为说明、目录、已加载定义。修改单项后再次导出对比。"
  ],
  "modules": [],
  "allowEmpty": true
}
