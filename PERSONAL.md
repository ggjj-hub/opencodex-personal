# 我的 OpenCodex

独立个人仓库：ggjj-hub/opencodex-personal（已设为公开 Public）。官方来源：lidge-jun/opencodex，许可证保留原项目 LICENSE。

## 分支约定

- `personal`：默认使用分支，包含个人修改。
- `upstream-release`：已接纳的官方稳定版基线，当前 v2.100.40。
- `origin`：自己的 GitHub 仓库。
- `upstream`：官方仓库，只拉取；本机已禁用向官方推送。

## 保留的修改

1. 用量脉冲：今日/7天/30天、请求/Token趋势、模型占比、覆盖率、60秒刷新、多语言、窄屏布局。
2. xAI include 兼容：仅在 xAI 上游移除不支持的 `output.encrypted_content`，避免 Grok 4.7 返回400。
3. 用量费用面板：按当前范围和来源展示 USD 标价折算、已计价请求均价、计价覆盖率与提供方费用分布；明确排除未计价请求，不作为实扣账单。

## 合并后续官方更新

先确认工作区干净。将下面 vX.Y.Z 替换成实际最新稳定版标签，创建更新分支并合并，保留个人提交与官方历史。

```powershell
git status
git fetch upstream --tags
git switch personal
git switch -c update/vX.Y.Z
git merge --no-ff vX.Y.Z
```

有冲突时逐文件保留新版接口与个人功能，不要整目录覆盖。重点检查 dashboard-overview-section.tsx、i18n 和 passthrough.ts。

```powershell
bun install --frozen-lockfile
bun run typecheck
bun test tests/adapters/openai/xai-include.test.ts
bun run privacy:scan
Push-Location gui
bun install --frozen-lockfile
bun test tests/usage-pulse-data.test.ts
bun run lint:i18n
bun run build
Pop-Location
```

完成测试、页面和上游请求验证后，再合并更新分支：

```powershell
git switch personal
git merge --ff-only update/vX.Y.Z
git branch -f upstream-release vX.Y.Z
git push origin personal upstream-release
```

更新分支保留以供回溯。默认不自动部署；当前运行的 npm 安装仍独立于本源码仓库。
发布时先备份已安装包，使用本分支完成构建和测试的产物，再进行本机部署与健康检查。
普通 `opencodex update` 会安装官方包，可能覆盖自定义界面和本地补丁，因此后续升级应从本仓库合并并验证。

## 仓库边界

只保存源码、测试和维护说明，不上传 .opencodex/.codex 运行目录、登录凭据、密钥、对话、日志、用量数据或本机备份。
GitHub Actions 默认关闭，避免继承官方发布和部署流程。需要自己的 CI 时另行配置。

## v2.100.40 同步记录（2026-12-31）

合并官方 v2.100.40，迁移 12 种语言的个人国际化键至拆分后的 locales 目录，移除上游已废弃的测试映射表，保留用量脉冲、费用面板和 Grok include 修复。
199 项针对性回归、6 项个人界面数据测试、TypeScript、国际化、结构和隐私检查通过。仪表盘构建成功。完整测试套件未运行。
部署后 CLI 和代理均为 2.100.40。Grok 4.7、DeepSeek V4 Pro 和 Vertex Gemini 4 Hydrogen 的实际调用均返回 HTTP 200。10 个 Vertex 模型保留，2.100.35 安装目录已备份。

## v2.100.35 同步记录（2026-12-08）

合并官方 v2.100.35，无文本冲突；保留用量脉冲、费用面板和 Grok include 修复。
224 项针对性回归、6 项个人界面数据测试、TypeScript、国际化、结构和隐私检查通过。新版与经典版界面构建成功。完整测试套件未运行。
部署后 CLI 和代理均为 2.100.35。Grok 4.7、DeepSeek V4 Pro 和 Vertex Gemini 4 Hydrogen 的实际调用均返回 HTTP 200。10 个 Vertex 模型保留，2.100.30 安装目录已备份。

## v2.100.30 同步记录（2026-12-08）

合并官方 v2.100.30（运行时升级至 Bun 1.5.0），无文本冲突；保留用量脉冲、费用面板和 Grok include 修复。
224 项针对性回归、6 项个人界面数据测试、TypeScript、国际化、结构和隐私检查通过。新版与经典版界面构建成功。完整测试套件未运行。
部署后 CLI 和代理均为 2.100.30。Grok 4.7、DeepSeek V4 Pro 和 Vertex Gemini 4 Hydrogen 的实际调用均返回 HTTP 200。10 个 Vertex 模型保留，2.100.28 安装目录已备份。

## v2.100.28 同步记录（2026-12-08）

合并官方 v2.100.28，解决 11 个语言文件、Responses 结构文档与测试映射冲突，保留双方说明、用量脉冲、费用面板和 Grok include 修复。
224 项针对性回归、6 项个人界面数据测试、TypeScript、国际化、结构和隐私检查通过。新版与经典版界面构建成功。完整测试套件未运行。
部署后 CLI 和代理均为 2.100.28。Grok 4.7、DeepSeek V4 Pro 和 Vertex Gemini 4 Hydrogen 的实际调用均返回 HTTP 200。10 个 Vertex 模型保留，2.100.19 安装目录已备份。

## v2.100.19 同步记录（2026-12-10）

合并官方 v2.100.19，解决 Responses 结构文档冲突并保留双方说明；保留用量脉冲、费用面板和 Grok include 修复。
216 项针对性回归、6 项个人界面数据测试、TypeScript、国际化、结构和隐私检查通过。新版与经典版界面构建成功。完整测试套件未运行。
部署后 CLI 和代理均为 2.100.19。Grok 4.7、DeepSeek V4 Pro 和 Vertex Gemini 4 Hydrogen 的实际调用均返回 HTTP 200。10 个 Vertex 模型保留，2.100.12 安装目录已备份。

## v2.100.12 同步记录（2026-12-03）

合并官方 v2.100.12，无文本冲突。保留用量脉冲、费用面板和 Grok include 修复。
216 项针对性回归、6 项个人界面数据测试、TypeScript、国际化、结构和隐私检查通过。新版与经典版界面构建成功。完整测试套件未运行。
部署后 CLI 和代理均为 2.100.12。Grok 4.7、DeepSeek V4 Pro 和 Vertex Gemini 4 Hydrogen 的实际调用均返回 HTTP 200。10 个 Vertex 模型保留，2.100.11 安装目录已备份。

## v2.100.11 同步记录（2026-11-30）

合并官方 v2.100.11，解决仪表盘文档冲突，同时保留上游 Ultrafast 计费说明、个人费用面板说明、用量脉冲和 Grok include 修复。
216 项针对性回归、6 项个人界面数据测试、TypeScript、国际化、结构和隐私检查通过。仪表盘与文档站构建成功。完整测试套件未运行。
部署后 CLI 和代理均为 2.100.11。Grok 4.7、DeepSeek V4 Pro 和 Vertex Gemini 4 Hydrogen 的实际调用均返回 HTTP 200。10 个 Vertex 模型保留，2.100.10 安装目录已备份。

## v2.100.10 同步记录（2026-11-26）

合并官方 v2.100.10，解决测试映射冲突并补充新增西班牙语翻译键；保留用量脉冲、费用面板和 Grok include 修复。
216 项针对性回归、6 项个人界面数据测试、TypeScript、国际化、结构和隐私检查通过。新版与经典版界面构建成功。完整测试套件未运行。
部署后 CLI 和代理均为 2.100.10。Grok 4.7、DeepSeek V4 Pro 和 Vertex Gemini 4 Hydrogen 的实际调用均返回 HTTP 200。10 个 Vertex 模型保留，2.100.8 安装目录已备份。

## v2.100.8 同步记录（2026-11-23）

合并官方 v2.100.8，无文本冲突。保留用量脉冲、费用面板和 Grok include 修复。
216 项针对性回归、6 项个人界面数据测试、TypeScript、国际化、结构和隐私检查通过。新版与经典版界面构建成功。完整测试套件未运行。
部署后 CLI 和代理均为 2.100.8。Grok 4.7、DeepSeek V4 Pro 和 Vertex Gemini 3.1 Pro 的实际调用均返回 HTTP 200。6 个 Vertex 模型保留，2.100.7 安装目录已备份。

## v2.100.7 同步记录（2026-11-21）

合并官方 v2.100.7，无文本冲突。保留用量脉冲、费用面板和 Grok include 修复。
216 项针对性回归、6 项个人界面数据测试、TypeScript、国际化、结构和隐私检查通过。新版与经典版界面构建成功。完整测试套件未运行。
部署后 CLI 和代理均为 2.100.7。Grok 4.7、DeepSeek V4 Pro 和 Vertex Gemini 3.1 Pro 的实际调用均返回 HTTP 200。6 个 Vertex 模型保留，2.100.6 安装目录已备份。

## v2.100.6 同步记录（2026-11-20）

合并官方 v2.100.6，解决仪表盘用量文档冲突，保留上游计费说明、个人费用面板说明、用量脉冲和 Grok include 修复。
216 项针对性回归、6 项个人界面数据测试、TypeScript、国际化、结构和隐私检查通过。仪表盘与文档站构建成功。完整测试套件未运行。
部署后 CLI 和代理均为 2.100.6。Grok 4.7、DeepSeek V4 Pro 和 Vertex Gemini 3.1 Pro 实测均返回 HTTP 200，6 个 Vertex 模型保留。2.100.4 安装目录已备份。

## v2.100.4 同步记录（2026-11-18）

合并官方 v2.100.4，无文本冲突。保留用量脉冲、费用面板和 Grok include 修复，按发布标签标记个人构建版本。
216 项针对性回归、6 项个人界面数据测试以及 TypeScript、国际化、结构和隐私检查通过。新版和经典版界面均构建成功。完整测试套件未运行。
部署后 CLI 和代理均为 2.100.4。Grok 4.7、DeepSeek V4 Pro 和 Google Vertex Gemini 3.1 Pro 的 Responses 请求均返回 HTTP 200 和 completed。6 个 Google 模型保留。
切换时临时将旧版任务计划程序状态查询时限从 1 秒延长到 5 秒，完成正常停止检查后恢复原文件，并备份 2.100.3 安装目录。

## v2.100.3 同步记录（2026-11-15）

合并官方 v2.100.3，无文本冲突；保留用量脉冲、费用面板和 Grok include 修复，个人构建版本标记为 2.100.3。
针对性回归 216 项及个人 GUI 数据测试 6 项通过；根 TypeScript、GUI 国际化、双界面构建、结构与隐私检查通过。
未运行完整测试套件；本次使用覆盖个人补丁及 Responses 转发路径的明确测试集，控制全库测试的时间与资源开销。
部署保留上一版本程序目录，运行配置与账号独立保存，不随源码打包。
部署后 CLI 与代理均为 2.100.3，ready 检查通过；Grok 4.7、DeepSeek V4 Pro、Google Vertex Gemini 3.1 Pro 实际 Responses 请求均返回 HTTP 200 与 completed；6 个 Google 模型保留。

## v2.100.2 同步记录（2026-11-11）

合并官方 v2.100.2，保留用量脉冲、费用面板和 Grok include 修复；说明文档冲突保留双方内容。
上游标签源码的 package.json 为 2.100.0，本个人构建将版本标记为对应的发布标签 2.100.2。
针对性回归 216 项及个人 GUI 数据测试 6 项通过；根 TypeScript、国际化、双界面构建、结构与隐私检查通过。
未运行完整测试套件；本次使用覆盖个人补丁及 Responses 转发路径的明确测试集，控制全库测试的时间与资源开销。
部署保留上一版本程序目录，运行配置与账号独立保存，不随源码打包。
部署后 CLI 与代理均为 2.100.2，ready 检查通过；Grok 4.7、DeepSeek V4 Pro、Google Vertex Gemini 3.1 Pro 的实际 Responses 请求均返回 HTTP 200 与 completed，6 个 Google 模型保留。
官方标签 v2.100.2 不包含旧发布标签 v2.99.0 的祖先链；个人分支保留双方历史，官方基线分支在核对远端旧提交后使用精确 lease 更新到新标签。

## v2.99.0 同步记录（2026-11-09）

合并官方 v2.99.0（包含 v2.98.0）；用量页采用上游拆分后的组件，保留个人费用面板、用量脉冲和 Grok include 修复。
针对性回归 216 项及个人 GUI 数据测试 6 项通过；根 TypeScript、GUI 国际化、双界面构建、结构与隐私检查通过。
未运行完整测试套件：本次采用覆盖个人补丁及 Responses 转发路径的明确测试集，避免全库测试的时间与资源开销。
本机部署保留旧版本完整目录，运行配置、账号与模型选择独立保存，不随源码打包。
部署后 CLI 与代理均为 2.99.0，ready 检查通过；Grok 4.7、DeepSeek V4 Pro、Google Vertex Gemini 3.1 Pro 的实际 Responses 请求均返回 HTTP 200 与 completed。Google 的 6 个已选模型保留。

## v2.97.0 同步记录（2026-11-05）

合并官方 v2.97.0，无文本冲突；保留用量脉冲、费用面板和 Grok include 修复。
针对性回归 216 项及个人 GUI 数据测试 6 项通过；TypeScript、国际化、GUI 构建、结构、隐私和文档站构建通过。
未运行完整测试套件；个人版从合并源码构建打包，本机切换保留旧版程序目录供回退。

## v2.96.0 同步记录（2026-11-02）

合并官方 v2.96.0（含 v2.95.0），解决 11 个语言文件的插入冲突，同时保留官方连接进度提示和个人 pulse 翻译。
保留用量脉冲、费用面板和 Grok include 兼容修复；针对性回归 216 项及个人 GUI 数据测试 6 项通过。
TypeScript、国际化、GUI 构建、结构、隐私扫描和文档站构建通过。未运行完整测试套件；本机切换保留旧版程序目录。

## v2.94.0 同步记录（2026-10-30）

合并官方 v2.94.0，保留用量脉冲、预估费用面板和 Grok include 兼容修复，无文本冲突。
针对性回归 216 项、个人 GUI 数据测试 6 项通过；TypeScript、GUI 国际化、GUI 构建、结构检查及文档站构建通过。
未运行完整测试套件；个人版从合并后的源码打包，本机切换保留旧版程序目录供回退。

## v2.93.0 同步记录（2026-10-28）

从官方稳定标签 v2.93.0 合并，保留用量脉冲和 xAI include 过滤；调整结构文档位置以符合新版行数上限。
使用 Bun 1.4.4 运行 xai-include、openai-responses-passthrough、test-layout、test-layout-tooling：216 通过，0 失败。
用量脉冲数据测试：3 通过，0 失败；根 TypeScript、GUI 国际化、GUI 构建、结构检查、隐私扫描及文档站构建通过。
自动依赖图选择测试因运行范围较大而主动终止，使用上述明确测试文件验证个人修改；未宣称全套测试通过。
部署产物从本分支执行 prepare-package 和 npm pack 生成，本机安装前保留旧版完整备份。
