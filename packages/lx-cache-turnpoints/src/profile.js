// Generated from tooling/panels.json
export default {
  "id": "lx-cache-turnpoints",
  "identity": "LXCacheTurnpoints",
  "version": "0.2.0",
  "command": "lxcacheturn",
  "title": [
    "Cache hit drops",
    "缓存命中突降定位"
  ],
  "heading": [
    "Cache hit drops help",
    "缓存命中突降定位用法"
  ],
  "action": [
    "Find drops",
    "定位下降"
  ],
  "verb": "locate",
  "hint": [
    "No input",
    "无需参数"
  ],
  "intro": [
    "Locate the steepest cache-read ratio drop between adjacent replies on the same model route.",
    "对相同模型相邻的有效输入用量记录计算缓存比例变化，标出最大降幅及发生轮次。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "",
  "noInput": true,
  "allowEmpty": true,
  "history": true,
  "tone": "#34598c",
  "path": "M3 4v16h18M6 8l4-3 4 9 6 3m-5 1 5-1-1-5",
  "detail": [
    "Read the turn and event of each before-and-after pair. The change is in percentage points.",
    "对照变化前后的回合与事件编号。差值单位为百分点。"
  ],
  "limits": [
    "Only the last 2,048 own events. Divide cache reads by total input including fresh input and cache writes. A reported total minus output can supply the denominator. Incomplete data or different routes break a pair. A drop does not identify its cause.",
    "仅核对本会话最近 2,048 条自身事件。分母为未缓存输入、缓存读写合计，也可由已报总量减输出得到。缺少可靠计数或切换路由时中止比较。下降不代表已知原因。"
  ],
  "shared": [
    "usage"
  ]
}
