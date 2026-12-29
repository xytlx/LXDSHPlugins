# Windows DSH Web · 121–125

Open the command shown below in a local Web session. Choose the English or 简体中文 button in the panel. Confirm every local file choice on the computer running DSH. Back up the profile and inputs before use. These independent tools are provided as is, without warranty.

在本地 Web 会话输入下表命令。界面初次显示英文，点「简体中文」切换。文件选择与确认在运行 DSH 的电脑上完成。使用前请备份配置和原件。本系列为独立工具，按现状提供，不作保证。

| No. | Command / 命令 | Scope / 范围 |
| --- | --- | --- |
| 121 | `/lxguard help` | Local DSH PowerShell tool calls and explicit file moves / 本机 PowerShell 工具调用与手动隔离还原 |
| 122 | `/lxreweave help` | Overlapping standalone V4 histories / 有重叠的同一独立会话副本 |
| 123 | `/lxtrial help` | Trusted local CLI builds, approved probes and optional repair packages / 可信本地版本、命令试验与可选修复包 |
| 124 | `/lxcommitreport help` | Scheduled turns and a local report directory / 已完成的定时任务与本机交付目录 |
| 125 | `/lxspanport help` | One accepted result bound to a specific tool, remote host and live session / 同一会话内指定远程主机及工具的一次结果 |

## Tested scope

Windows with Node.js 24 and isolated DSH Web profiles for 0.3.0-rc.5, 0.4.0-rc.1, 0.4.0-rc.2 and 0.4.1-alpha.1. QA uses local synthetic data without a live model. Activation and bilingual panel checks are distinct from the targeted tests below.

- 121 checked static parsing and refusal before local dispatch. The native transfer moved 100 files and a fresh process restored them with matching hashes. Avoid live project folders that other processes can write. External commands, inherited shell state and malicious scripts are outside this protection.
- 122 tested overlapping 1–80 and 61–120 histories in plain and compressed form on each version. The official loader read 120 events and reopened 127 after a simulated follow-up. Unverified copies must stay separate.
- 123 used controlled command failures across synthetic plugin lists and a real local CLI test with three deliberately conflicting fixtures. A test profile does not confine executable code. Check file digests against a trusted source.
- 124 used controlled scheduler receipts and local files. The check covers missing parts, stale files, retries and interruption before publication. It cannot attest to the accuracy of the report or external delivery.
- 125 received a 100 MiB stream from a dedicated local WSL 2 Linux guest via a test host binding. After a guest restart, a UTF-8 search and full digest matched, with one producer execution. DSH stayed running. This did not test SSH or a physical server.

## 实测范围

四个版本均在 Windows 隔离配置中安装验证，使用合成数据，未连接真实模型。原有 120 款保持各自的版本声明。不要将这些测试外推到未列出的宿主和平台。

- 121 验证了执行前拦截以及 100 个文件跨进程恢复，逐文件摘要一致。只在可信的静止目录操作。无法覆盖外部程序或任意脚本。
- 122 在四版官方加载器中分别验证普通和压缩日志。两份重叠副本恢复出 120 条事件，模拟续写后重开读出 127 条。未通过验证的恢复结果应与日常配置隔离。
- 123 使用合成组合进行算法测试，另以三个受控测试包在真实 CLI 中复现顺序冲突。临时配置无法限制代码的系统权限，请只试验可信包。
- 124 使用受控调度回执和本机文件，检查了缺件、过期、重复和提交前中断。未验证真实外部投递和报告事实。
- 125 使用本机 WSL 2 Linux 测试端和主机绑定工具。生成一次 100 MiB 文本，重启 Linux 实例后仍能定位标记，整份内容摘要一致。DSH 进程保持运行。未测试物理服务器与 SSH。
