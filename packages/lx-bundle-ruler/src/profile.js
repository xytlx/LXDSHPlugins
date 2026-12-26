// Generated from tooling/panels.json
export default {
  "id": "lx-bundle-ruler",
  "identity": "LXBundleRuler",
  "command": "lxbundles",
  "title": [
    "Plugin change report",
    "插件升级前后核对"
  ],
  "heading": [
    "Plugin change report help",
    "插件升级前后核对用法"
  ],
  "action": [
    "Compare",
    "核对"
  ],
  "verb": "check",
  "hint": [
    "No input",
    "无需参数"
  ],
  "intro": [
    "Compare installed plugin versions and enabled states with a baseline you save.",
    "保存当前插件名、版本和启用状态，经明确操作与现况比对。"
  ],
  "retain": [
    "A saved baseline contains only package names, versions and enabled flags. Clear it before uninstalling if you do not wish to keep it.",
    "基线只含包名、版本和启用状态。如不需保留，请先清除再卸载。"
  ],
  "example": "",
  "path": "M4 5h11v10H4zM8 19h12V9m-9-1v4m-2-2h4",
  "tone": "#344c7c",
  "noInput": true,
  "extra": [
    [
      "save",
      "Save current versions",
      "保存当前版本"
    ],
    [
      "clear",
      "Clear baseline",
      "清除基线"
    ]
  ],
  "detail": [
    "Save the current list before an upgrade. Compare afterwards to find unexpected changes.",
    "升级前保存当前版本，升级后核对新增、移除、降级和启用变化。"
  ],
  "limits": [
    "Save replaces the previous baseline for this DSH profile. Clear deletes the baseline. This plugin neither installs nor rolls back other plugins. Non-semantic versions are marked changed without guessing a direction.",
    "保存会替换当前配置的旧基线，清除会删除基线。不会安装、更新或回滚其他插件。非标准版本只报告变化，不猜测升降方向。"
  ],
  "allowEmpty": true,
  "requires": [
    "pluginManager"
  ]
}
