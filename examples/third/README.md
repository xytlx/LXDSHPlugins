# Round 3 · Local walkthroughs / 第三轮本地示例

Open this directory as your local DSH project. Install only the desired plugin. Paste a command from below in the conversation. Each block includes the expected first line in English and Simplified Chinese. These are synthetic inputs. The local commands do not need a model request.

将本目录作为 DSH 本地项目打开。只需安装想试用的插件，把下方命令粘贴到对话中。命令后给出预期的中英文首行。所有输入均为合成样例，本地命令无需发送模型请求。

Leave the example files as plain text. The manifest pairs are data only. The patch is for inspection, never application. The JSON Lines example contains a deliberate syntax error, and the preflight list deliberately names unavailable files.

样例均为纯文本。清单对仅用作数据，补丁只供检查，请勿应用。JSONL 样例特意含一条错误记录，前置条件清单也特意列出不可用的文件。

The four Office checks work on your own non-sensitive files. Live tools and dashboards use your current local DSH session. [All plugins](../../README.md) · [中文目录](../../README.zh-CN.md)。

办公文档检查请使用自己的非敏感文件。实时检查与看板需要本地 DSH 状态。

## 61 · [Tool schema compatibility / 工具参数类型预检](../../docs/lx-schema-type-check.md)

```text
/lxschema check r3/tools.json
```

- 2/4 tools need review · 3 flags
- 2/4 个工具需复核 · 3 项提示

## 64 · [Response shape changes / 接口字段变化对照](../../docs/lx-json-field-shifts.md)

```text
/lxfields compare r3/before.json | r3/after.json
```

- 4 field changes · 8 → 8 records
- 4 个字段变化 · 8 → 8 条记录

## 65 · [Join size preview / 双表关联行数预演](../../docs/lx-join-row-budget.md)

```text
/lxjoin estimate r3/orders.csv | r3/items.csv | id | order_id
```

- Inner 7 · left 9 · right 9 · full 11
- 内连接 7 · 左连接 9 · 右连接 9 · 全连接 11

## 66 · [Flattened name conflicts / 文件汇总重名预演](../../docs/lx-flat-path-clashes.md)

```text
/lxflatten plan r3/paths.txt
```

- 6 files · 2 conflicts · 4 renames
- 6 个文件 · 2 处冲突 · 4 个改名

## 67 · [JSONL batch boundaries / JSONL 按字节分批](../../docs/lx-record-batch-cuts.md)

```text
/lxbatches split r3/records.txt | 28
```

- 2 batches · 3 valid · 3 isolated · 92 bytes
- 2 批 · 有效 3 · 隔离 3 · 92 字节

## 68 · [Markdown table to TSV / 表格粘贴保真转换](../../docs/lx-markdown-paste-grid.md)

```text
/lxpaste convert r3/report.md | 2
```

- Table 2 · 4 × 3 · guarded 2
- 表格 2 · 4 × 3 · 保护 2 处

## 69 · [Footnote renumbering / 脚注引用重排](../../docs/lx-footnote-sequence-map.md)

```text
/lxfootnotes reorder r3/notes.md
```

- 3 definitions · unused 0
- 3 条定义 · 未引用 0

## 70 · [Heading link repair / 文档目录与锚点修正](../../docs/lx-heading-link-map.md)

```text
/lxoutline build r3/guide.md
```

- 6 headings · 1 repeated · 2 broken
- 6 个标题 · 重名 1 · 失效 2

## 71 · [Inline markup hazards / 行内标记误渲染定位](../../docs/lx-markup-loss-check.md)

```text
/lxmarkup scan r3/draft.md
```

- 4 locations to review · UTF-16 columns
- 4 处需复核 · 列按 UTF-16 计

## 76 · [Skill migration review / 技能迁移复核包](../../docs/lx-skill-transfer-audit.md)

```text
/lxskillmove compare r3/old/entry.md | r3/new/entry.md
```

- 5 structural changes
- 5 项结构变化

## 78 · [Reproduction brief kit / 问题复现材料包](../../docs/lx-repro-case-kit.md)

```text
/lxrepro compare r3/runs.tsv
```

- Unstable 1 · one-factor 1 · multi-factor 1
- 不稳定 1 · 单因素线索 1 · 多因素 1

## 79 · [Acceptance traceability / 验收用例追溯包](../../docs/lx-acceptance-links.md)

```text
/lxaccept trace r3/requirements.csv | r3/cases.csv
```

- Covered 2/5 · 4 findings
- 已覆盖 2/5 · 4 项需复核

## 80 · [Quotation evidence kit / 引文逐字核对包](../../docs/lx-quote-evidence-kit.md)

```text
/lxcitations verify r3/paper.txt | r3/quotes.tsv
```

- exact 1 · whitespace only 1 · mismatch 1 · out of range 1
- 完全一致 1 · 仅空白不同 1 · 错引 1 · 越界 1

## 81 · [Column dictionary kit / 数据字典编制包](../../docs/lx-column-dictionary-kit.md)

```text
/lxcolumns inspect r3/sample.csv
```

- 3 draft columns · 3 records
- 3 列字典草稿 · 3 条记录

## 85 · [Run prerequisite checks / 运行前置条件清单](../../docs/lx-run-input-gates.md)

```text
/lxprecheck check r3/inputs.tsv
```

- 2/5 ready · hold for review
- 2/5 项满足 · 待核对

## 87 · [Parallel batch planner / 并行批次排程](../../docs/lx-batch-slot-plan.md)

```text
/lxslots plan r3/jobs.tsv | 3
```

- 24 min · peak 3 · 3 lanes
- 24 分钟 · 并发峰值 3 · 3 个通道

## 88 · [Review line mapping / 评审行号迁移](../../docs/lx-review-line-map.md)

```text
/lxlinemap map r3/review.diff | src/main.js | 2,5,9
```

- Line map · src/main.js → src/main.js
- 行号映射 · src/main.js → src/main.js

## 89 · [Non-text patch changes / 补丁非正文变更核查](../../docs/lx-patch-mode-audit.md)

```text
/lxmodes scan r3/review.diff
```

- 4 metadata changes / 6 files
- 6 个文件中有 4 个含元数据改动

## 90 · [Manifest review / 依赖与脚本变更审阅](../../docs/lx-dependency-delta-check.md)

```text
/lxmanifest compare r3/base-manifest.json | r3/next-manifest.json
```

- 5 manifest changes
- 5 项声明变化

## 91 · [Branch edit overlap / 分支改动交集](../../docs/lx-branch-edit-overlap.md)

```text
/lxintersect compare r3/left.diff | r3/right.diff
```

- 3 shared file pairs · 1 overlaps
- 3 组同文件改动 · 1 处重叠

## 92 · [Review ownership map / 评审责任覆盖核对](../../docs/lx-review-coverage-map.md)

```text
/lxowners match r3/owners.txt | r3/review.diff
```

- 6 files · uncovered 3 · unsupported or uncertain 0
- 6 个文件 · 无负责人 3 · 需人工判断 0

## 93 · [Branch retention review / 分支清理前核对](../../docs/lx-branch-retention.md)

```text
/lxbranches review r3/branches.tsv
```

- 5 branches · 1 synced candidates · no deletion
- 5 个分支 · 1 个同步候选 · 不执行删除

## 99 · [Review change volume / 代码评审工作量看板](../../docs/lx-review-load-chart.md)

```text
/lxchurn measure r3/review.diff
```

- +5 · −1 · 1 binary · 1 renamed · 3 folders
- +5 · −1 · 二进制 1 · 改名 1 · 目录 3

## 100 · [Test run comparison / 测试回归看板](../../docs/lx-suite-outcome-diff.md)

```text
/lxtestdiff compare r3/before.xml | r3/after.xml
```

- new failure 1 · recovered 1 · persistent 1 · skipped 1 · missing 1 · duplicate 0 · new pass 0 · passed 1
- 新增失败 1 · 已恢复 1 · 持续失败 1 · 跳过 1 · 未再出现 1 · 重复键 0 · 新增通过 0 · 通过 1
