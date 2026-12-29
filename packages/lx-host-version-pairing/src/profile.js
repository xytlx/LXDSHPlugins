// Generated from tooling/panels.json
export default {
  "id": "lx-host-version-pairing",
  "identity": "LXHostVersionPairing",
  "title": [
    "Two-host version picker",
    "双宿主兼容选版单"
  ],
  "intro": [
    "Find declared package versions shared by two DSH hosts and identify packages that need separate releases.",
    "按两版宿主计算插件声明兼容交集，区分需分版安装和未知项。"
  ],
  "detail": [
    "Enter two full host versions and package manifests. Use exact versions, comparisons, caret, tilde, star or double-bar alternatives. Installation still needs testing.",
    "填两个完整宿主版本与包清单。支持完整版本、比较符、波浪号、脱字符、星号和双竖线分支。仍需实装验证。"
  ],
  "command": "lxpickver",
  "n": 102,
  "heading": [
    "Two-host version picker help",
    "双宿主兼容选版单用法"
  ],
  "path": "M3 6h18M3 18h18M7 3v6m10 6v6M9 12h6m-2-2 2 2-2 2",
  "tone": "#593aaa",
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
    "hosts": [
      "0.3.0-rc.5",
      "0.4.0-rc.1"
    ],
    "packages": [
      {
        "name": "analysis",
        "version": "1.0.0",
        "engines": {
          "dsh": "0.3.0-rc.5 || 0.4.0-rc.1"
        }
      },
      {
        "name": "legacy",
        "version": "1.0.0",
        "engines": {
          "dsh": "0.3.0-rc.5"
        }
      },
      {
        "name": "legacy",
        "version": "2.0.0",
        "engines": {
          "dsh": "0.4.0-rc.1"
        }
      },
      {
        "name": "draft",
        "version": "1.0.0"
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
    "Enter two full host versions and package manifests. Use exact versions, comparisons, caret, tilde, star or double-bar alternatives. Installation still needs testing.",
    "填两个完整宿主版本与包清单。支持完整版本、比较符、波浪号、脱字符、星号和双竖线分支。仍需实装验证。"
  ],
  "modules": [],
  "allowEmpty": true
}
