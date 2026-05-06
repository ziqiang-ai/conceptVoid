# Prisma

## 本地数据库

```bash
docker compose up -d postgres
npm run prisma:generate
npm run prisma:migrate
```

默认连接串见 `.env.example`：

```text
postgresql://postgres:postgres@localhost:5432/concept_void?schema=public
```

## MVP 表

- `sessions`
- `projects`
- `concepts`
- `voids`
- `candidates`
- `reports`
- `feedback`
- `event_logs`
- `ai_call_logs`

`users` 和 `relations` 已预留，但 v0.1 前端不一定完整使用。

