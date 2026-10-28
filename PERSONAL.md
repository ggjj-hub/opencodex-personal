# 我的 OpenCodex

独立私有仓库：ggjj-hub/opencodex-personal。官方来源：lidge-jun/opencodex，许可证保留原项目 LICENSE。

## 分支约定

- `personal`：默认使用分支，包含个人修改。
- `upstream-release`：已接纳的官方稳定版基线，当前 v2.92.0。
- `origin`：自己的 GitHub 仓库。
- `upstream`：官方仓库，只拉取；本机已禁用向官方推送。

## 保留的修改

1. 用量脉冲：今日/7天/30天、请求/Token趋势、模型占比、覆盖率、60秒刷新、多语言、窄屏布局。
2. xAI include 兼容：仅在 xAI 上游移除不支持的 `output.encrypted_content`，避免 Grok 4.7 返回400。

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
