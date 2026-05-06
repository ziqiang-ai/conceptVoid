# 概念棱镜 / Concept Void

Concept Void 是一个面向复杂想法诊断的 AI 产品。用户输入产品方案、研究问题或文章框架后，系统抽取已有概念、检测结构性认知空洞，并推荐可补全的关键概念。

这个目录把现有规格文档整理成可开工项目包：

- `docs/`：架构、埋点、AI 质量、上线清单等协作文件。
- `concept-void-web/`：Next.js + Prisma 的 MVP Web 应用骨架。
- 原始 PRD、UX、数据库/API、前端骨架、Prompt 评测文档仍保留在上一级资料包中，作为需求来源。

## MVP 闭环

```text
首页
→ 新建诊断输入
→ AI 概念抽取
→ 用户确认概念
→ AI 空洞检测
→ 结果页查看空洞和候选概念
→ 生成 / 复制诊断报告
→ 反馈与埋点记录
```

## 开工顺序

1. 进入 `concept-void-web/`，安装依赖并复制 `.env.example` 为 `.env.local`。
2. 确认 `docs/architecture.md` 中的技术决策，尤其是数据库、AI provider、埋点和部署平台。
3. 根据 `prisma/schema.prisma` 初始化数据库 migration。
4. 先用 mock 数据打通前端五个页面，再接入 API。
5. 用 `tests/evals/` 中的样例跑通 AI 输出质量检查。

## 当前状态

这是一套 MVP 启动骨架，不是完整产品实现。它已经包含：

- 工程配置文件
- 核心目录结构
- Prisma schema
- OpenAPI 契约
- Prompt 初版
- AI 输出 JSON Schema
- 埋点计划
- 上线检查清单
- 可继续填充的 Next.js 页面与组件骨架

