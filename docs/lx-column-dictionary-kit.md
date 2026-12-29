# LXColumnDictionaryKit · Column dictionary kit / 数据字典编制包

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-column-dictionary-kit-0.4.1.tgz) · [Full instructions / 安装与卸载](../packages/lx-column-dictionary-kit/README.md) · [All plugins / 全部插件](../README.md)

## English

Generate a reusable column dictionary and find records that violate it. Copy data to a UTF-8 dictionary.json file. Add | dictionary.json after the next table to validate its columns and values.

Send `/lxcolumns help` in a local session. Replace example inputs with your own.

```text
/lxcolumns inspect sample.csv
```

![Instructions in DSH Web](screenshots/lx-column-dictionary-kit/help-en.png)

The JSON fields are name, kind, nullable and optional identifier width. Allowed kinds are text, boolean, integer, number and identifier. Only empty fields count as null.
In the DSH skill chooser, select lx-column-dictionary-kit to request the companion workflow. This optional action can send context to your configured model. The local check works independently.

Station codes start with zero. The draft dictionary preserves their width and identifies a nullable measurement.

![Column dictionary kit in DSH Web](screenshots/lx-column-dictionary-kit/en.png)

CSV or TSV up to 2 MiB, 100 columns. Inferred types require review. Leading zeroes are retained as identifiers. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

提供数据交接技能，按列归纳空值、类型和前导零，生成可复用的字段规范并定位后续批次的例外行。将「复制数据」的结果保存为 UTF-8 dictionary.json。下次在表名后追加 | dictionary.json 验证结构与字段值。

在本地会话输入 `/lxcolumns help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxcolumns inspect sample.csv
```

![插件用法](screenshots/lx-column-dictionary-kit/help-zh-CN.png)

JSON 字段为 name、kind、nullable 以及可选的标识宽度 width。类型使用 text、boolean、integer、number、identifier，仅空字段算空值。
在 DSH 技能选择器中选择 lx-column-dictionary-kit 可调用随附流程。此可选操作可能把上下文发送给配置的模型。本地检查可独立使用。

站点编号带前导零。字典草稿保留编号宽度，并识别可为空的测量值。

![数据字典编制包实装效果](screenshots/lx-column-dictionary-kit/zh-CN.png)

CSV 或 TSV 限 2 MiB、100 列。推断类型需复核，前导零视为标识特征。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
