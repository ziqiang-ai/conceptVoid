# Concept Void API 契约说明 v0.1

机器可读版本见：

```text
concept-void-web/openapi.yaml
```

## 1. 统一响应

成功响应：

```json
{
  "ok": true,
  "data": {},
  "meta": {
    "request_id": "req_xxx"
  }
}
```

错误响应：

```json
{
  "ok": false,
  "error": {
    "code": "AI_TIMEOUT",
    "message": "诊断生成超时，请稍后重试。",
    "details": {}
  },
  "meta": {
    "request_id": "req_xxx"
  }
}
```

## 2. MVP 必须 API

| Method | Path | 用途 |
|---|---|---|
| POST | `/api/v1/sessions` | 创建匿名 session |
| POST | `/api/v1/projects` | 创建项目 |
| GET | `/api/v1/projects/:project_id` | 获取项目 |
| POST | `/api/v1/projects/:project_id/extract-concepts` | AI 概念抽取 |
| PUT | `/api/v1/projects/:project_id/concepts` | 保存确认后的概念 |
| POST | `/api/v1/projects/:project_id/detect-voids` | AI 空洞检测 |
| GET | `/api/v1/projects/:project_id/diagnosis` | 获取诊断结果 |
| POST | `/api/v1/candidates/:candidate_id/action` | 接受或忽略候选概念 |
| POST | `/api/v1/feedback` | 保存反馈 |
| POST | `/api/v1/projects/:project_id/generate-report` | 生成报告 |
| GET | `/api/v1/projects/:project_id/report/latest` | 获取最新报告 |
| POST | `/api/v1/events` | 写入埋点 |

## 3. 延后 API

| Method | Path | 说明 |
|---|---|---|
| GET | `/api/v1/projects` | 历史项目列表，v0.2 |
| PATCH | `/api/v1/projects/:project_id` | 编辑项目基础信息，v0.2 |
| GET | `/api/v1/projects/:project_id/concepts` | 单独获取概念列表，v0.2 可补 |
| POST | `/api/v1/reports/:report_id/copy-event` | 可先用 `/events` 替代 |

