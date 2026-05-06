# Concept Void 安全与隐私说明 v0.1

## 1. MVP 原则

- 不在客户端暴露 AI provider key。
- `.env.local` 不进入 git。
- 用户输入有长度限制，避免异常成本和超长 prompt。
- 错误响应不返回堆栈。
- IP 地址只保存 hash，不保存明文。
- AI call log 默认保存摘要和结构化输出，谨慎保存 raw input。

## 2. 数据分类

| 数据 | 风险 | MVP 处理 |
|---|---|---|
| 用户输入的项目目标 | 中 | 存入 `projects.rawInput`，后续可脱敏 |
| AI 输出 JSON | 中 | 存入 `ai_call_logs.outputJson` |
| 报告 Markdown | 中 | 存入 `reports.markdownContent` |
| 匿名 session | 低 | Cookie + `sessions` 表 |
| IP | 中 | 只保存 hash |
| API key | 高 | 仅服务端环境变量 |

## 3. 上线前检查

- [ ] 确认 `.env.local` 不在 git。
- [ ] 确认所有 AI 调用只在服务端执行。
- [ ] 确认错误页不显示 stack trace。
- [ ] 确认日志不打印完整 API key。
- [ ] 确认导出报告前不包含其他用户数据。

