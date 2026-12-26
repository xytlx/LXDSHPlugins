// Generated from tooling/panels.json
export default {
  "id": "lx-model-route-pair",
  "identity": "LXModelRoutePair",
  "command": "lxroute",
  "title": [
    "Model route check",
    "当前与默认模型核对"
  ],
  "heading": [
    "Model route check help",
    "当前与默认模型核对用法"
  ],
  "action": [
    "Check",
    "检查"
  ],
  "verb": "check",
  "hint": [
    "No input",
    "无需参数"
  ],
  "intro": [
    "Compare the active session model and provider with the current DSH defaults.",
    "并列比对当前与默认的提供方、模型及差异。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "",
  "noInput": true,
  "requires": [
    "agentDefaultModel"
  ],
  "path": "M4 5h7l4 4 5-5m-5 0h5v5M4 19h7l4-4 5 5m-5 0h5v-5M4 12h5",
  "tone": "#584481",
  "detail": [
    "Check whether a model switch reached this session. Only the model and provider identifiers are compared.",
    "检查切换模型后本会话是否跟随。仅比较模型与提供方标识。"
  ],
  "limits": [
    "Reads the selected provider and model identifiers from the session and DSH defaults. Conceals URLs and suspicious identifiers. Names can still be private. No API call, credential inspection, model switch, connectivity check or verification of the upstream backend.",
    "从会话和 DSH 默认配置读取提供方与模型名，隐藏网址和可疑标识。自定义名称也可能涉及隐私。不发请求、不读凭证、不切换模型，不验证网络连通性或实际后端。"
  ],
  "allowEmpty": true
}
