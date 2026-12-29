# LXProfileSieveLab · Upgrade trials / 插件升级试验

Reproduce plugin conflicts in temporary profiles. Isolate a failing group and retest the fix. Use verified backups and review each result. This independent tool is provided as is, without warranty.

在临时配置复现升级冲突，缩小故障组合并复验修复。 本工具按现状提供，不作保证，操作前请备份并核对结果。

Run /lxtrial on Windows. Only test audited local bundles and DSH CLI installations you trust. Temporary profiles separate settings, not OS access. The test executes real code with your account permissions. Work offline with a disposable OS account for untrusted inputs. The plugin never installs a replacement into your daily profile.

Create a UTF-8 JSON plan. Each reference is an object with an absolute file path and its lowercase SHA-256. Use lib/bin.js for each DSH installation. Supply one package record per unique bundle, in load order. Each probe invokes /command help and checks success and the optional case-sensitive substring expect. requires lists other package names. An omitted base or repair archive uses target. A minimal result is local to this test and order.

```json
{"base":{"file":"E:/old/lib/bin.js","sha256":"…"},"target":{"file":"E:/new/lib/bin.js","sha256":"…"},"packages":[{"name":"lx-example","command":"example","requires":[],"base":{"file":"E:/old/example.tgz","sha256":"…"},"target":{"file":"E:/new/example.tgz","sha256":"…"},"repair":{"file":"E:/fix/example.tgz","sha256":"…"}}]}
```

Set LX_TRIAL_PLAN and LX_TRIAL_SHA256 before starting DSH, then start and refresh from the panel. Alternatively run `node src/trial.js plan.json <plan-sha256>` with a compatible Node.js runtime in the extracted package. Open the resulting timestamped .results.json beside the plan. Keep the CLI, packages and plan read-only until finished.

输入 /lxtrial。按上例指定两套 DSH 的 lib/bin.js 和已核查插件包的绝对路径与实际 SHA-256。按加载顺序排列插件，填入命令名、依赖、旧版、目标版本及修复包。试验检查各包帮助命令和可选的预期文本，使用临时配置，仍以本机账户权限运行代码。只运行可信文件。设置上述环境变量后启动，或用命令行运行并打开同目录的结果。结论限本次试验中的局部最小组合，不会替换日常配置。
