# Concept Void 埋点计划 v0.1

## 1. 指标目标

MVP 需要验证用户是否在诊断中获得清晰的 "Aha Moment"。

核心指标：

| 指标 | 定义 |
|---|---|
| Aha Rate | 完成结果页查看后，点击有帮助或接受候选概念的项目占比 |
| Candidate Accept Rate | 被接受候选概念数 / 展示候选概念数 |
| Report Copy Rate | 复制报告的项目数 / 生成报告的项目数 |
| Diagnosis Completion Rate | 完成空洞检测的项目数 / 创建项目数 |

## 2. 通用事件属性

所有事件建议包含：

| 属性 | 类型 | 说明 |
|---|---|---|
| `event_id` | string | 客户端生成或服务端生成 |
| `session_id` | string | 匿名 session |
| `project_id` | string | 关联项目，可为空 |
| `user_id` | string | 登录后使用，MVP 可为空 |
| `route` | string | 当前页面路径 |
| `source` | string | `client` / `server` |
| `created_at` | datetime | 服务端写入时间 |

## 3. 页面浏览事件

| 事件名 | 触发时机 | P0 |
|---|---|---|
| `landing_view` | 首页加载 | 是 |
| `new_project_view` | 输入页加载 | 是 |
| `concept_confirm_view` | 概念确认页加载 | 是 |
| `results_view` | 诊断结果页加载 | 是 |
| `report_view` | 报告页加载 | 是 |

## 4. 核心行为事件

| 事件名 | 触发时机 | 关键属性 |
|---|---|---|
| `start_diagnosis_click` | 首页 CTA 点击 | `cta_location` |
| `input_submit` | 输入页提交 | `scenario_type`, `goal_length`, `concept_count_hint` |
| `project_created` | Project 创建成功 | `project_id` |
| `concept_extract_start` | 开始概念抽取 | `project_id` |
| `concept_extract_complete` | 概念抽取成功 | `concept_count`, `latency_ms` |
| `concept_extract_failed` | 概念抽取失败 | `error_code`, `latency_ms` |
| `concept_added` | 用户新增概念 | `concept_layer` |
| `concept_edited` | 用户编辑概念 | `field_names` |
| `concept_deleted` | 用户删除概念 | `concept_source` |
| `concept_confirm_complete` | 用户确认概念 | `confirmed_count`, `deleted_count`, `added_count` |
| `diagnosis_start` | 点击检测空洞 | `concept_count` |
| `diagnosis_complete` | 空洞检测完成 | `void_count`, `candidate_count`, `latency_ms` |
| `diagnosis_failed` | 空洞检测失败 | `error_code`, `latency_ms` |
| `void_card_click` | 点击空洞卡片 | `void_id`, `void_type`, `severity` |
| `void_helpful_click` | 点击有帮助 | `void_id`, `void_type` |
| `void_not_helpful_click` | 点击没说中 | `void_id`, `void_type` |
| `candidate_accept` | 接受候选概念 | `candidate_id`, `void_id` |
| `candidate_reject` | 忽略候选概念 | `candidate_id`, `void_id` |
| `report_generate_click` | 点击生成报告 | `project_id` |
| `report_generate_complete` | 报告生成成功 | `report_id`, `latency_ms` |
| `report_copy` | 复制报告 | `report_id`, `content_length` |

## 5. AI 质量事件

| 事件名 | 触发时机 | 关键属性 |
|---|---|---|
| `ai_call_start` | 调用模型前 | `prompt_type`, `prompt_version`, `provider`, `model` |
| `ai_call_success` | 模型返回并通过校验 | `latency_ms`, `input_tokens`, `output_tokens` |
| `ai_call_schema_error` | JSON Schema 校验失败 | `prompt_type`, `error_path` |
| `ai_call_retry` | 触发重试 | `retry_reason`, `retry_index` |
| `ai_call_failed` | 最终失败 | `error_code`, `error_message` |

## 6. MVP 仪表盘

首版只需要四张表：

1. 漏斗：`landing_view → input_submit → concept_extract_complete → diagnosis_complete → report_copy`
2. AI 成功率：按 `prompt_type` 查看成功 / 失败 / schema error。
3. 空洞反馈：按 `void_type` 查看 helpful / not helpful。
4. 候选接受率：按 `void_type` 和 `scenario_type` 查看 accept rate。

