# Try one plugin at a time · 单款实测示例

Use the [source ZIP](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/LXDSHPlugins-Source.zip) or a checkout. Open the **LXDSHPlugins folder containing `examples`** as a local DSH project. From the [plugin list](../README.md), install just the matching `.tgz` and enable it. Paste one command into the local conversation. No build is needed. All files here are synthetic. The sample profiles, schedules and Git listings are text inputs only. Do not use them as live configurations.

下载[源码 ZIP](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/LXDSHPlugins-Source.zip)并解压，也可使用仓库副本。将**包含 `examples` 的 LXDSHPlugins 目录**作为 DSH 本地项目打开。先在[插件表](../README.zh-CN.md)下载并启用对应的单款 `.tgz`，再发送一条示例命令。无需编译。这里都是合成文件。配置、时间表和 Git 清单只作核对输入，请勿用作真实配置。

## 01 · [Long text reader / 超长文本续读](../docs/lx-byte-selvedge.md)

```text
/lxread open examples/long-line.json
/lxread next
```

The second segment starts with 🧭. The symbol spans four bytes and stays intact across the page boundary.

第二段应从 🧭 开始。这个符号占 4 字节，分页后保持完整。

## 07 · [Table intake check / 表格导入体检](../docs/lx-table-intake.md)

```text
/lxtable check examples/stations.csv
```

Two headings differ only in case.

有两个表头仅大小写不同。

## 18 · [MCP name check / MCP 工具重名检查](../docs/lx-mcp-name-audit.md)

```text
/lxmcp check examples/tools.json
```

Two different server and tool pairs produce one public name.

两种服务与工具组合形成同一公开名称。

## 42 · [Profile selection audit / 配置启用清单核对](../docs/lx-profile-roster.md)

```text
/lxprofile compare examples/original.json | examples/next.json
```

Two common bundles switch order.

两个共同插件的顺序对调。

## 43 · [Scheduled delivery gaps / 定时投递缺口核对](../docs/lx-schedule-gaps.md)

```text
/lxgaps match examples/schedule.json | 90
```

One receipt is 45 seconds late. One plan has no matching receipt.

一条回执迟到 45 秒，另一次计划没有匹配的回执。

## 44 · [Workspace folder preview / 多根工作区导入预览](../docs/lx-root-nest-lens.md)

```text
/lxfolders preview examples/roots.json
```

Two roots are the same and another is nested.

有一个重复目录和一个嵌套目录。

## 45 · [Patch position check / 补丁落点核对](../docs/lx-hunk-landings.md)

```text
/lxhunks match examples/b.diff | examples/report.txt
```

The target has one extra line before the matching text.

对应的原文比预期晚一行，唯一匹配位于第 3 行。

## 46 · [Staging boundary review / 提交遗漏核对](../docs/lx-stage-edges.md)

```text
/lxstage review examples/status.txt
```

One file has additional edits after staging.

一个文件暂存后又有修改。

## 48 · [Untracked file sizes / 未跟踪文件体积排行](../docs/lx-snapshot-weight.md)

```text
/lxweights rank examples/files.txt
```

One name repeats and one file is unavailable.

一条路径重复，一个文件不可用。

## 50 · [Worktree ownership / 工作树归属核对](../docs/lx-worktree-bearing.md)

```text
/lxworktrees locate examples/trees.txt | /demo/book/art/a.png
```

The inner worktree owns this path and is locked.

归属更深一层的工作树，该工作树已锁定。

## 51 · [Patch revision review / 两版补丁复核](../docs/lx-patch-recross.md)

```text
/lxpatchsets compare examples/a.diff | examples/b.diff
```

The same edit moved to a different line.

同一处改动只移动了行号。

## 52 · [Translation key parity / 双语资源缺项核对](../docs/lx-locale-stitch.md)

```text
/lxlocales compare examples/en.json | examples/zh-CN.json
```

A repeated placeholder is missing.

同一占位符在译文中少了一次。

## 58 · [Math delimiter review / Markdown 公式边界](../docs/lx-math-span-audit.md)

```text
/lxmath check examples/note.md
```

A price may be treated as math. The final display block has no closing delimiter.

价格可能被当成公式，末尾的公式块未闭合。

## 59 · [Reference image migration / 引用式图片迁移](../docs/lx-image-aliases.md)

```text
/lxrefs convert examples/note.md
```

A local image can be rewritten inline.

一处本地图片引用可改为行内写法。

## 60 · [Copied text boundary / 长文件复制断点定位](../docs/lx-copy-frontier.md)

```text
/lxcopied compare examples/report.txt | examples/pasted.txt
```

The paste ends after line two. Resume at line three.

副本只有两行，可从原文第 3 行继续。
