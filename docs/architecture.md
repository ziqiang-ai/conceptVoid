# Concept Void 技术架构决策 v0.1

## 1. 目标

MVP 的技术目标不是一次性做完整知识管理系统，而是稳定打通一个高价值闭环：

```text
输入复杂想法 → 抽取概念 → 用户确认 → 检测空洞 → 推荐候选概念 → 生成报告 → 收集反馈
```

架构优先级：

1. AI 输出结构稳定，可验证、可记录、可重试。
2. 产品闭环短，首轮诊断体验完整。
3. 数据模型为历史项目、付费、重新诊断预留空间。
4. 前端先报告体验，图谱作为轻量辅助。

## 2. 技术栈

| 模块 | 决策 | 说明 |
|---|---|---|
| Web 框架 | Next.js App Router | 同时承载页面和 API Routes，减少 MVP 复杂度 |
| UI | Tailwind CSS + 本地基础组件 | 先不用重型组件系统，保留后续接 shadcn/ui 的空间 |
| 表单校验 | Zod | 前后端共享输入校验思路 |
| 数据库 | PostgreSQL | 支持 JSON、数组、索引和后续分析 |
| ORM | Prisma | 快速生成类型安全 client 和 migration |
| AI Provider | 可替换 provider wrapper | 默认 OpenAI 兼容接口，避免业务代码绑定单一模型 |
| 埋点 | event_logs 表起步，预留 PostHog | MVP 先保证事件可落库 |
| 错误监控 | Sentry 预留 | 上线前接入 |
| 部署 | Vercel + 托管 PostgreSQL | MVP 成本低，后续可迁移 |

## 3. 应用边界

MVP 只做游客或轻账号体验：

- 游客可以完成一次诊断。
- 保存历史项目、付费、高级 PDF 导出延后。
- 报告支持 Markdown 复制。
- AI 调用同步执行，超时后提示重试；异步队列延后。

## 4. 代码分层

```text
app/                 路由、页面入口、API Route
features/            按业务流程组织的客户端页面
components/          可复用 UI 和业务展示组件
lib/                 API client、类型、常量、AI wrapper、工具函数
prisma/              数据模型和 migration
tests/evals/         AI 输出质量评测样例
```

## 5. 后端模块

| 模块 | 职责 |
|---|---|
| Session | 匿名访问、设备级追踪、后续登录升级 |
| Project | 用户输入、诊断状态、总体判断 |
| Concept | AI 抽取概念和用户补充概念 |
| Void | 结构性空洞 |
| Candidate | 推荐补全概念 |
| Report | Markdown 诊断报告 |
| Feedback | 空洞 / 候选 / 报告反馈 |
| EventLog | 产品行为埋点 |
| AiCallLog | Prompt、模型、耗时、输出和错误记录 |

## 6. AI 调用策略

AI 调用分三步：

1. `concept_extraction`：从用户输入中抽取 5-15 个概念。
2. `void_detection`：基于确认后的概念检测 3-5 个结构性空洞。
3. `report_generation`：把诊断结果转成可复制的 Markdown 报告。

所有 AI 输出必须经过 JSON Schema 或 Zod 校验。格式错误时允许一次修复重试；内容过泛时触发一次具体化重试。

## 7. 状态流转

```text
draft
→ concepts_extracted
→ concepts_confirmed
→ diagnosis_completed
→ report_generated
```

前端路由对应：

| 状态 | 页面 |
|---|---|
| `draft` | `/new` |
| `concepts_extracted` | `/projects/:id/concepts` |
| `concepts_confirmed` | `/projects/:id/concepts` 或检测 loading |
| `diagnosis_completed` | `/projects/:id/results` |
| `report_generated` | `/projects/:id/report` |

## 8. 非目标

v0.1 不做：

- 完整账号体系
- 支付系统
- PDF 高级导出
- 多人协作
- 复杂图数据库
- 完整历史项目管理
- 多模型自动路由

