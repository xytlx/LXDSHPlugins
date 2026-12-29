# LXJsonFieldShifts · Response shape changes / 接口字段变化对照

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-json-field-shifts-0.4.1.tgz) · [Full instructions / 安装与卸载](../packages/lx-json-field-shifts/README.md) · [All plugins / 全部插件](../README.md)

## English

Compare nested field presence, nulls and types without echoing data values. Use two arrays of objects, two JSON Lines files or one object per file. Array elements share one path.

Send `/lxfields help` in a local session. Replace example inputs with your own.

```text
/lxfields compare before.json | after.json
```

![Instructions in DSH Web](screenshots/lx-json-field-shifts/help-en.png)

Paths use / for fields, /* for array items, ~0 for ~, ~1 for / and ~2 for a literal *. Counts refer to records that include the field.

Between two exports, the identifier changes type, a nested field gains nulls and one new field appears rarely.

![Response shape changes in DSH Web](screenshots/lx-json-field-shifts/en.png)

Up to 2 MiB per file and 20,000 records. Presence is counted once per top-level record. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

对照两份 JSON 记录的嵌套字段类型、可选性和空值，列出变化位置，不显示原始值。每份输入可用对象数组、每行一个对象的 JSONL 或单一对象。同一数组的各项合并观察。

在本地会话输入 `/lxfields help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxfields compare before.json | after.json
```

![插件用法](screenshots/lx-json-field-shifts/help-zh-CN.png)

路径以 / 分字段，/* 代表数组元素，~0、~1、~2 依次代表原名里的 ~、/、*。计数按含此字段的记录数。

两次导出之间，编号类型改变，嵌套字段出现空值，新列只在少量记录中出现。

![接口字段变化对照实装效果](screenshots/lx-json-field-shifts/zh-CN.png)

每个文件最多 2 MiB、2 万条记录。出现次数按顶层记录去重。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
