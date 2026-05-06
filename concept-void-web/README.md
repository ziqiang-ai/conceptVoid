# concept-void-web

Concept Void MVP Web 应用骨架。

## 本地启动

```bash
npm install
cp .env.example .env.local
npm run dev
```

默认访问：

```text
http://localhost:3000
```

## 常用命令

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
npm run prisma:generate
npm run prisma:migrate
```

## 目录

```text
app/                 Next.js App Router 页面和 API
components/          UI 与业务展示组件
features/            页面级业务流程
lib/                 类型、API client、AI prompt/schema、工具函数
prisma/              Prisma schema 和 migration
tests/evals/         AI 质量评测样例
```

## MVP 页面

| 页面 | 路由 |
|---|---|
| 首页 | `/` |
| 新建诊断 | `/new` |
| 概念确认 | `/projects/:id/concepts` |
| 诊断结果 | `/projects/:id/results` |
| 报告 | `/projects/:id/report` |

## 注意

当前是项目骨架，API Route 和真实 AI 调用还需要继续实现。前端可先通过 `lib/mock-data.ts` 打通体验。

