# 概念棱镜 / Concept Void 数据库 Schema + API Spec v0.1

## 0. 文档信息

**产品名称**：概念棱镜 / Concept Void  
**版本**：MVP v0.1  
**文档类型**：Database Schema + API Specification  
**目标读者**：后端工程师、全栈工程师、AI 工程师、前端工程师  
**目标**：为 MVP 实现提供稳定的数据结构与 API 契约，支撑“输入复杂想法 → 概念抽取 → 概念确认 → 空洞检测 → 候选概念推荐 → 报告生成 → 用户反馈”的最小闭环。

---

# 1. MVP 核心闭环

MVP v0.1 只需要支撑以下流程：

```text
Create Project
→ Extract Concepts
→ Confirm / Edit Concepts
→ Detect Voids
→ View Diagnosis
→ Accept / Reject Candidates
→ Generate Report
→ Copy Report
→ Submit Feedback
→ Track Events
```

对应核心数据对象：

| 对象 | 说明 |
|---|---|
| User | 用户，MVP 可匿名或轻账号 |
| Session | 匿名会话，用于游客体验和埋点 |
| Project | 一次诊断项目 |
| Concept | 用户已有或 AI 推荐的概念 |
| Relation | 概念之间的关系 |
| Void | 认知空洞 |
| Candidate | 用于补空洞的候选概念 |
| Report | 诊断报告 |
| Feedback | 用户对空洞、候选概念、报告的反馈 |
| EventLog | 产品埋点事件 |
| AiCallLog | AI 调用日志 |

---

# 2. 设计原则

## 2.1 Schema 设计原则

1. **MVP 优先**：先支持核心闭环，不提前复杂化为完整知识图谱系统。
2. **可演化**：为后续历史项目、重新诊断、团队空间、长期概念空间预留字段。
3. **可追踪**：关键 AI 生成内容必须能追踪 prompt_type、model、latency、raw_output。
4. **可反馈**：所有关键推荐必须能被用户反馈，用于计算 Aha Rate 和输出质量优化。
5. **可解释**：Void、Candidate、Relation 必须保存解释文本，而不是只保存结构 ID。
6. **用户最终提交权**：Candidate 被接受后才转化为正式 Concept。

## 2.2 API 设计原则

1. REST 风格，MVP 简单优先。
2. 前端一次页面尽量少请求，结果页通过一个 diagnosis API 拉取完整数据。
3. AI 相关接口返回 request_id，便于问题追踪。
4. 所有写操作返回最新资源状态。
5. 错误响应统一格式。
6. API 返回结构尽量稳定，方便前端快速开发。

---

# 3. ERD 概览

```text
User 1 ─── * Project
Session 1 ─── * Project
Project 1 ─── * Concept
Project 1 ─── * Relation
Project 1 ─── * Void
Void 1 ─── * Candidate
Project 1 ─── * Report
Project 1 ─── * EventLog
Project 1 ─── * AiCallLog

Candidate accepted → Concept(source = ai_recommended, status = accepted)

Feedback 可绑定：
- Project
- Concept
- Relation
- Void
- Candidate
- Report
```

---

# 4. 枚举定义

## 4.1 user_status

```text
anonymous
registered
pro
team
admin
```

MVP v0.1 可只使用：

```text
anonymous
registered
```

## 4.2 scenario_type

```text
startup_product
product_prd
research_paper
learning_path
strategy_analysis
general
```

## 4.3 project_status

```text
draft
concepts_extracted
concepts_confirmed
diagnosis_completed
report_generated
archived
```

## 4.4 concept_source

```text
user_explicit
ai_extracted
ai_recommended
manual_added
```

## 4.5 concept_status

```text
draft
confirmed
accepted
ignored
archived
```

## 4.6 concept_layer

```text
object
method
meta
meta_meta
unknown
```

## 4.7 relation_type

```text
semantic
causal
dependency
bridge
symmetry
hierarchy
analogy
conflict
unknown
```

## 4.8 void_type

```text
bridge
symmetry
mechanism
causal
meta
unknown
```

## 4.9 void_status

```text
open
resolved
ignored
archived
```

## 4.10 candidate_status

```text
suggested
accepted
rejected
saved
replaced
```

## 4.11 feedback_target_type

```text
concept
relation
void
candidate
report
project
```

## 4.12 feedback_value

```text
helpful
not_helpful
accurate
inaccurate
accepted
rejected
too_generic
confusing
other
```

## 4.13 ai_prompt_type

```text
concept_extraction
void_detection
report_generation
candidate_regeneration
output_repair
```

## 4.14 ai_call_status

```text
success
failed
repaired
retried
```

---

# 5. PostgreSQL Schema

> 说明：以下为 MVP 推荐表结构。字段类型可根据 ORM 调整。ID 推荐使用 UUID。

---

## 5.1 users

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE,
  name TEXT,
  status TEXT NOT NULL DEFAULT 'registered',
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

CREATE INDEX idx_users_email ON users(email);
```

### 字段说明

| 字段 | 说明 |
|---|---|
| id | 用户 ID |
| email | 登录邮箱，MVP 可选 |
| status | anonymous / registered / pro 等 |
| deleted_at | 软删除 |

---

## 5.2 sessions

```sql
CREATE TABLE sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  anonymous_id TEXT,
  user_agent TEXT,
  ip_hash TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_seen_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_sessions_user_id ON sessions(user_id);
CREATE INDEX idx_sessions_anonymous_id ON sessions(anonymous_id);
```

### MVP 用途

- 游客体验；
- 事件埋点；
- Aha Rate 计算；
- 未登录项目临时归属。

---

## 5.3 projects

```sql
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  session_id UUID REFERENCES sessions(id) ON DELETE SET NULL,
  title TEXT,
  goal TEXT NOT NULL,
  raw_input TEXT NOT NULL,
  existing_concepts_input TEXT,
  current_confusion TEXT,
  scenario_type TEXT NOT NULL DEFAULT 'general',
  status TEXT NOT NULL DEFAULT 'draft',
  overall_diagnosis TEXT,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  archived_at TIMESTAMPTZ,
  deleted_at TIMESTAMPTZ
);

CREATE INDEX idx_projects_user_id ON projects(user_id);
CREATE INDEX idx_projects_session_id ON projects(session_id);
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_projects_created_at ON projects(created_at DESC);
```

### 字段说明

| 字段 | 说明 |
|---|---|
| goal | 用户项目目标 |
| raw_input | 用户原始完整输入 |
| existing_concepts_input | 用户手动输入的已有概念 |
| current_confusion | 当前困惑 |
| scenario_type | 场景类型 |
| overall_diagnosis | 空洞检测后的总体判断 |
| metadata | 预留，如语言、模型版本、来源渠道 |

---

## 5.4 concepts

```sql
CREATE TABLE concepts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  source TEXT NOT NULL DEFAULT 'ai_extracted',
  status TEXT NOT NULL DEFAULT 'draft',
  layer TEXT NOT NULL DEFAULT 'unknown',
  confidence NUMERIC(4,3),
  source_quote TEXT,
  position_x NUMERIC,
  position_y NUMERIC,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_concepts_project_id ON concepts(project_id);
CREATE INDEX idx_concepts_status ON concepts(status);
CREATE INDEX idx_concepts_source ON concepts(source);
CREATE INDEX idx_concepts_layer ON concepts(layer);
CREATE UNIQUE INDEX idx_concepts_project_name_unique ON concepts(project_id, lower(name));
```

### 字段说明

| 字段 | 说明 |
|---|---|
| source | user_explicit / ai_extracted / ai_recommended / manual_added |
| status | draft / confirmed / accepted / ignored |
| layer | object / method / meta / meta_meta |
| confidence | AI 抽取置信度 |
| source_quote | 来自用户输入的原句 |
| position_x / position_y | 轻量图谱位置，v0.1 可为空 |

---

## 5.5 relations

```sql
CREATE TABLE relations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  source_concept_id UUID NOT NULL REFERENCES concepts(id) ON DELETE CASCADE,
  target_concept_id UUID NOT NULL REFERENCES concepts(id) ON DELETE CASCADE,
  relation_type TEXT NOT NULL DEFAULT 'unknown',
  strength NUMERIC(4,3) NOT NULL DEFAULT 0.5,
  explanation TEXT,
  is_ai_generated BOOLEAN NOT NULL DEFAULT TRUE,
  user_feedback TEXT,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT relation_no_self_loop CHECK (source_concept_id <> target_concept_id)
);

CREATE INDEX idx_relations_project_id ON relations(project_id);
CREATE INDEX idx_relations_source ON relations(source_concept_id);
CREATE INDEX idx_relations_target ON relations(target_concept_id);
CREATE INDEX idx_relations_type ON relations(relation_type);
```

### MVP 说明

MVP v0.1 中 Relation 可先由空洞检测结果隐式生成，也可以在 v0.2 再加强。若研发时间紧，relations 表可以建好但不在前端完整展示。

---

## 5.6 voids

```sql
CREATE TABLE voids (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  void_type TEXT NOT NULL DEFAULT 'unknown',
  severity INTEGER NOT NULL DEFAULT 3 CHECK (severity BETWEEN 1 AND 5),
  explanation TEXT NOT NULL,
  consequence_if_missing TEXT,
  status TEXT NOT NULL DEFAULT 'open',
  related_concept_names TEXT[] NOT NULL DEFAULT '{}',
  related_concept_ids UUID[] NOT NULL DEFAULT '{}',
  sort_order INTEGER NOT NULL DEFAULT 0,
  helpful_count INTEGER NOT NULL DEFAULT 0,
  not_helpful_count INTEGER NOT NULL DEFAULT 0,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_voids_project_id ON voids(project_id);
CREATE INDEX idx_voids_type ON voids(void_type);
CREATE INDEX idx_voids_status ON voids(status);
CREATE INDEX idx_voids_severity ON voids(severity DESC);
```

### 字段说明

| 字段 | 说明 |
|---|---|
| title | 空洞标题，例如“学习效果闭环缺失” |
| void_type | bridge / symmetry / mechanism / causal / meta |
| severity | 重要性 1—5 |
| explanation | 为什么这是空洞 |
| consequence_if_missing | 不补会怎样 |
| related_concept_names | 相关概念名称，方便 LLM 输出直接保存 |
| related_concept_ids | 后端匹配到的 concept IDs |
| helpful_count | 用户反馈有帮助次数 |
| not_helpful_count | 用户反馈无帮助次数 |

---

## 5.7 candidates

```sql
CREATE TABLE candidates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  void_id UUID NOT NULL REFERENCES voids(id) ON DELETE CASCADE,
  concept_id UUID REFERENCES concepts(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  description TEXT,
  why_needed TEXT,
  connects_to TEXT[] NOT NULL DEFAULT '{}',
  action_suggestion TEXT,
  status TEXT NOT NULL DEFAULT 'suggested',
  sort_order INTEGER NOT NULL DEFAULT 0,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_candidates_project_id ON candidates(project_id);
CREATE INDEX idx_candidates_void_id ON candidates(void_id);
CREATE INDEX idx_candidates_status ON candidates(status);
CREATE UNIQUE INDEX idx_candidates_void_name_unique ON candidates(void_id, lower(name));
```

### Candidate → Concept 规则

当用户接受候选概念时：

1. Candidate.status = accepted；
2. 创建 Concept：
   - name = candidate.name；
   - description = candidate.description；
   - source = ai_recommended；
   - status = accepted；
3. Candidate.concept_id 指向新 Concept；
4. 记录 candidate_accept 事件。

---

## 5.8 reports

```sql
CREATE TABLE reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  title TEXT,
  summary TEXT,
  markdown_content TEXT NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  generated_by TEXT NOT NULL DEFAULT 'ai',
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_reports_project_id ON reports(project_id);
CREATE INDEX idx_reports_created_at ON reports(created_at DESC);
```

### MVP 策略

MVP v0.1 可以每次重新生成报告时覆盖最新版本，也可以创建新版本。建议简单起见：

- `POST /generate-report` 默认创建新版本；
- `GET /report/latest` 返回最新报告。

---

## 5.9 feedback

```sql
CREATE TABLE feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  session_id UUID REFERENCES sessions(id) ON DELETE SET NULL,
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  target_type TEXT NOT NULL,
  target_id UUID NOT NULL,
  value TEXT NOT NULL,
  comment TEXT,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_feedback_project_id ON feedback(project_id);
CREATE INDEX idx_feedback_target ON feedback(target_type, target_id);
CREATE INDEX idx_feedback_value ON feedback(value);
CREATE INDEX idx_feedback_created_at ON feedback(created_at DESC);
```

### 用途

- Aha Rate 计算；
- 空洞质量评估；
- Candidate Accept Rate；
- Prompt 优化数据。

---

## 5.10 event_logs

```sql
CREATE TABLE event_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  session_id UUID REFERENCES sessions(id) ON DELETE SET NULL,
  project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
  event_name TEXT NOT NULL,
  event_props JSONB NOT NULL DEFAULT '{}'::jsonb,
  page_url TEXT,
  referrer TEXT,
  user_agent TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_event_logs_event_name ON event_logs(event_name);
CREATE INDEX idx_event_logs_project_id ON event_logs(project_id);
CREATE INDEX idx_event_logs_session_id ON event_logs(session_id);
CREATE INDEX idx_event_logs_created_at ON event_logs(created_at DESC);
```

### 核心事件

```text
landing_view
start_diagnosis_click
input_submit
concept_extract_start
concept_extract_complete
concept_confirm_complete
diagnosis_start
diagnosis_complete
void_helpful_click
void_not_helpful_click
candidate_accept
candidate_reject
report_generate
report_view
report_copy
```

---

## 5.11 ai_call_logs

```sql
CREATE TABLE ai_call_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  session_id UUID REFERENCES sessions(id) ON DELETE SET NULL,
  request_id TEXT NOT NULL,
  prompt_type TEXT NOT NULL,
  model TEXT,
  provider TEXT,
  status TEXT NOT NULL DEFAULT 'success',
  input_tokens INTEGER,
  output_tokens INTEGER,
  latency_ms INTEGER,
  prompt_version TEXT,
  error_message TEXT,
  input_summary JSONB,
  output_json JSONB,
  raw_output TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_ai_call_logs_project_id ON ai_call_logs(project_id);
CREATE INDEX idx_ai_call_logs_request_id ON ai_call_logs(request_id);
CREATE INDEX idx_ai_call_logs_prompt_type ON ai_call_logs(prompt_type);
CREATE INDEX idx_ai_call_logs_status ON ai_call_logs(status);
CREATE INDEX idx_ai_call_logs_created_at ON ai_call_logs(created_at DESC);
```

### 隐私建议

MVP 内部测试可以保存 raw_output，但正式上线前应增加：

- 是否保存原始输入的配置；
- 用户删除项目时级联删除 AI 日志；
- 企业版默认不保存 raw prompt。

---

# 6. Prisma Schema 参考

> 若使用 Prisma，可参考以下模型。实际实现时可根据项目规范拆分。

```prisma
model User {
  id        String    @id @default(uuid())
  email     String?   @unique
  name      String?
  status    String    @default("registered")
  avatarUrl String?
  createdAt DateTime  @default(now())
  updatedAt DateTime  @updatedAt
  deletedAt DateTime?

  sessions  Session[]
  projects  Project[]
  feedbacks Feedback[]
  events    EventLog[]
  aiLogs    AiCallLog[]

  @@map("users")
}

model Session {
  id          String   @id @default(uuid())
  userId      String?
  anonymousId String?
  userAgent   String?
  ipHash      String?
  createdAt   DateTime @default(now())
  lastSeenAt  DateTime @default(now())

  user      User?      @relation(fields: [userId], references: [id], onDelete: SetNull)
  projects  Project[]
  feedbacks Feedback[]
  events    EventLog[]
  aiLogs    AiCallLog[]

  @@index([userId])
  @@index([anonymousId])
  @@map("sessions")
}

model Project {
  id                    String    @id @default(uuid())
  userId                String?
  sessionId             String?
  title                 String?
  goal                  String
  rawInput              String
  existingConceptsInput String?
  currentConfusion      String?
  scenarioType          String    @default("general")
  status                String    @default("draft")
  overallDiagnosis      String?
  metadata              Json      @default("{}")
  createdAt             DateTime  @default(now())
  updatedAt             DateTime  @updatedAt
  archivedAt            DateTime?
  deletedAt             DateTime?

  user       User?       @relation(fields: [userId], references: [id], onDelete: SetNull)
  session    Session?    @relation(fields: [sessionId], references: [id], onDelete: SetNull)
  concepts   Concept[]
  relations  Relation[]
  voids      Void[]
  candidates Candidate[]
  reports    Report[]
  feedbacks  Feedback[]
  events     EventLog[]
  aiLogs     AiCallLog[]

  @@index([userId])
  @@index([sessionId])
  @@index([status])
  @@index([createdAt])
  @@map("projects")
}

model Concept {
  id          String   @id @default(uuid())
  projectId   String
  name        String
  description String?
  source      String   @default("ai_extracted")
  status      String   @default("draft")
  layer       String   @default("unknown")
  confidence  Decimal? @db.Decimal(4, 3)
  sourceQuote String?
  positionX   Decimal?
  positionY   Decimal?
  metadata    Json     @default("{}")
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  project Project @relation(fields: [projectId], references: [id], onDelete: Cascade)

  sourceRelations Relation[] @relation("RelationSource")
  targetRelations Relation[] @relation("RelationTarget")
  candidates      Candidate[]

  @@index([projectId])
  @@index([status])
  @@index([source])
  @@index([layer])
  @@unique([projectId, name])
  @@map("concepts")
}

model Relation {
  id              String   @id @default(uuid())
  projectId       String
  sourceConceptId String
  targetConceptId String
  relationType    String   @default("unknown")
  strength        Decimal  @default(0.5) @db.Decimal(4, 3)
  explanation     String?
  isAiGenerated   Boolean  @default(true)
  userFeedback    String?
  metadata        Json     @default("{}")
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt

  project       Project @relation(fields: [projectId], references: [id], onDelete: Cascade)
  sourceConcept Concept @relation("RelationSource", fields: [sourceConceptId], references: [id], onDelete: Cascade)
  targetConcept Concept @relation("RelationTarget", fields: [targetConceptId], references: [id], onDelete: Cascade)

  @@index([projectId])
  @@index([sourceConceptId])
  @@index([targetConceptId])
  @@index([relationType])
  @@map("relations")
}

model Void {
  id                   String   @id @default(uuid())
  projectId            String
  title                String
  voidType             String   @default("unknown")
  severity             Int      @default(3)
  explanation          String
  consequenceIfMissing String?
  status               String   @default("open")
  relatedConceptNames  String[] @default([])
  relatedConceptIds    String[] @default([])
  sortOrder            Int      @default(0)
  helpfulCount         Int      @default(0)
  notHelpfulCount      Int      @default(0)
  metadata             Json     @default("{}")
  createdAt            DateTime @default(now())
  updatedAt            DateTime @updatedAt

  project    Project     @relation(fields: [projectId], references: [id], onDelete: Cascade)
  candidates Candidate[]

  @@index([projectId])
  @@index([voidType])
  @@index([status])
  @@index([severity])
  @@map("voids")
}

model Candidate {
  id               String   @id @default(uuid())
  projectId        String
  voidId           String
  conceptId        String?
  name             String
  description      String?
  whyNeeded        String?
  connectsTo       String[] @default([])
  actionSuggestion String?
  status           String   @default("suggested")
  sortOrder        Int      @default(0)
  metadata         Json     @default("{}")
  createdAt        DateTime @default(now())
  updatedAt        DateTime @updatedAt

  project Project  @relation(fields: [projectId], references: [id], onDelete: Cascade)
  void    Void     @relation(fields: [voidId], references: [id], onDelete: Cascade)
  concept Concept? @relation(fields: [conceptId], references: [id], onDelete: SetNull)

  @@index([projectId])
  @@index([voidId])
  @@index([status])
  @@unique([voidId, name])
  @@map("candidates")
}

model Report {
  id              String   @id @default(uuid())
  projectId       String
  title           String?
  summary         String?
  markdownContent String
  version         Int      @default(1)
  generatedBy     String   @default("ai")
  metadata        Json     @default("{}")
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt

  project Project @relation(fields: [projectId], references: [id], onDelete: Cascade)

  @@index([projectId])
  @@index([createdAt])
  @@map("reports")
}

model Feedback {
  id         String   @id @default(uuid())
  userId     String?
  sessionId  String?
  projectId  String?
  targetType String
  targetId   String
  value      String
  comment    String?
  metadata   Json     @default("{}")
  createdAt  DateTime @default(now())

  user    User?    @relation(fields: [userId], references: [id], onDelete: SetNull)
  session Session? @relation(fields: [sessionId], references: [id], onDelete: SetNull)
  project Project? @relation(fields: [projectId], references: [id], onDelete: Cascade)

  @@index([projectId])
  @@index([targetType, targetId])
  @@index([value])
  @@index([createdAt])
  @@map("feedback")
}

model EventLog {
  id         String   @id @default(uuid())
  userId     String?
  sessionId  String?
  projectId  String?
  eventName  String
  eventProps Json     @default("{}")
  pageUrl    String?
  referrer   String?
  userAgent  String?
  createdAt  DateTime @default(now())

  user    User?    @relation(fields: [userId], references: [id], onDelete: SetNull)
  session Session? @relation(fields: [sessionId], references: [id], onDelete: SetNull)
  project Project? @relation(fields: [projectId], references: [id], onDelete: SetNull)

  @@index([eventName])
  @@index([projectId])
  @@index([sessionId])
  @@index([createdAt])
  @@map("event_logs")
}

model AiCallLog {
  id            String   @id @default(uuid())
  projectId     String?
  userId        String?
  sessionId     String?
  requestId     String
  promptType    String
  model         String?
  provider      String?
  status        String   @default("success")
  inputTokens   Int?
  outputTokens  Int?
  latencyMs     Int?
  promptVersion String?
  errorMessage  String?
  inputSummary  Json?
  outputJson    Json?
  rawOutput     String?
  createdAt     DateTime @default(now())

  project Project? @relation(fields: [projectId], references: [id], onDelete: SetNull)
  user    User?    @relation(fields: [userId], references: [id], onDelete: SetNull)
  session Session? @relation(fields: [sessionId], references: [id], onDelete: SetNull)

  @@index([projectId])
  @@index([requestId])
  @@index([promptType])
  @@index([status])
  @@index([createdAt])
  @@map("ai_call_logs")
}
```

---

# 7. API 通用规范

## 7.1 Base URL

```text
/api/v1
```

## 7.2 Content Type

```http
Content-Type: application/json
```

## 7.3 认证策略

MVP v0.1：

- 游客可使用匿名 session；
- 保存历史项目可后续接入登录；
- API 支持 `X-Session-Id`；
- 登录后支持 user_id 绑定。

请求头建议：

```http
X-Session-Id: uuid
Authorization: Bearer <token>   # v0.2+
```

## 7.4 统一成功响应

```json
{
  "success": true,
  "data": {},
  "request_id": "req_abc123"
}
```

## 7.5 统一错误响应

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Project goal is required.",
    "details": {}
  },
  "request_id": "req_abc123"
}
```

## 7.6 常见错误码

| code | HTTP | 说明 |
|---|---:|---|
| VALIDATION_ERROR | 400 | 请求字段错误 |
| NOT_FOUND | 404 | 资源不存在 |
| UNAUTHORIZED | 401 | 未登录或 token 无效 |
| FORBIDDEN | 403 | 无权限 |
| RATE_LIMITED | 429 | 请求过多 |
| AI_TIMEOUT | 504 | AI 调用超时 |
| AI_OUTPUT_INVALID | 502 | AI 输出格式错误 |
| INTERNAL_ERROR | 500 | 服务端错误 |

---

# 8. API Spec

---

## 8.1 Session API

### POST /api/v1/sessions

创建匿名 session。

#### Request

```json
{
  "anonymous_id": "anon_123",
  "user_agent": "Mozilla/5.0"
}
```

#### Response

```json
{
  "success": true,
  "data": {
    "session": {
      "id": "uuid",
      "anonymous_id": "anon_123",
      "created_at": "2026-05-06T00:00:00Z"
    }
  },
  "request_id": "req_001"
}
```

---

## 8.2 Project API

### POST /api/v1/projects

创建一个诊断项目。

#### Request

```json
{
  "title": "AI 教育产品方案",
  "goal": "我想做一个面向成人学习者的 AI 教育产品。",
  "raw_input": "我想做一个 AI 教育产品，目标用户是成人学习者。现在想到的概念有：用户画像、课程内容、AI 助教、订阅制、社群运营、SEO 增长、MVP、技术栈。但我感觉方案不完整，不知道缺什么。",
  "existing_concepts_input": "用户画像、课程内容、AI 助教、订阅制、社群运营、SEO 增长、MVP、技术栈",
  "current_confusion": "感觉方案不完整，但不知道缺什么。",
  "scenario_type": "startup_product"
}
```

#### Validation

| 字段 | 规则 |
|---|---|
| goal | 必填，最少 20 字符 |
| raw_input | 必填 |
| scenario_type | 可选，默认 general |

#### Response

```json
{
  "success": true,
  "data": {
    "project": {
      "id": "project_uuid",
      "title": "AI 教育产品方案",
      "goal": "我想做一个面向成人学习者的 AI 教育产品。",
      "scenario_type": "startup_product",
      "status": "draft",
      "created_at": "2026-05-06T00:00:00Z"
    }
  },
  "request_id": "req_002"
}
```

---

### GET /api/v1/projects/:project_id

获取项目详情。

#### Response

```json
{
  "success": true,
  "data": {
    "project": {
      "id": "project_uuid",
      "title": "AI 教育产品方案",
      "goal": "我想做一个面向成人学习者的 AI 教育产品。",
      "raw_input": "...",
      "existing_concepts_input": "...",
      "current_confusion": "...",
      "scenario_type": "startup_product",
      "status": "draft",
      "overall_diagnosis": null,
      "created_at": "2026-05-06T00:00:00Z",
      "updated_at": "2026-05-06T00:00:00Z"
    }
  },
  "request_id": "req_003"
}
```

---

### PATCH /api/v1/projects/:project_id

更新项目基本信息。

#### Request

```json
{
  "title": "AI 成人教育产品",
  "goal": "我想做一个帮助成人持续学习的 AI 教育产品。",
  "current_confusion": "不确定留存机制和学习效果如何设计。",
  "scenario_type": "startup_product"
}
```

#### Response

```json
{
  "success": true,
  "data": {
    "project": {
      "id": "project_uuid",
      "title": "AI 成人教育产品",
      "status": "draft",
      "updated_at": "2026-05-06T00:10:00Z"
    }
  },
  "request_id": "req_004"
}
```

---

### GET /api/v1/projects

获取当前用户或 session 的项目列表。

#### Query Params

```text
?page=1&page_size=20&status=diagnosis_completed
```

#### Response

```json
{
  "success": true,
  "data": {
    "projects": [
      {
        "id": "project_uuid",
        "title": "AI 教育产品方案",
        "scenario_type": "startup_product",
        "status": "diagnosis_completed",
        "created_at": "2026-05-06T00:00:00Z",
        "updated_at": "2026-05-06T00:20:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "page_size": 20,
      "total": 1
    }
  },
  "request_id": "req_005"
}
```

MVP v0.1 可选实现。若没有历史项目页，可延后到 v0.2。

---

## 8.3 Concept Extraction API

### POST /api/v1/projects/:project_id/extract-concepts

调用 AI 从项目输入中抽取概念。

#### Request

```json
{
  "force": false
}
```

#### Behavior

1. 读取 Project；
2. 调用 concept_extraction prompt；
3. 解析 AI JSON；
4. 保存 Concepts；
5. 更新 Project.status = concepts_extracted；
6. 写入 AiCallLog；
7. 写入 concept_extract_complete 事件。

#### Response

```json
{
  "success": true,
  "data": {
    "project_id": "project_uuid",
    "project_summary": "这是一个面向成人学习者的 AI 教育产品方案。",
    "initial_observation": "当前方案已经覆盖用户、内容、功能和增长，但留存与学习效果闭环较弱。",
    "concepts": [
      {
        "id": "concept_uuid_1",
        "name": "用户画像",
        "description": "目标用户的特征、需求、能力水平和使用动机。",
        "source": "user_explicit",
        "status": "draft",
        "layer": "object",
        "confidence": 0.94,
        "source_quote": "目标用户是成人学习者"
      },
      {
        "id": "concept_uuid_2",
        "name": "AI 助教",
        "description": "通过 AI 提供学习陪伴、答疑和个性化辅助的功能角色。",
        "source": "user_explicit",
        "status": "draft",
        "layer": "method",
        "confidence": 0.91,
        "source_quote": "有 AI 助教"
      }
    ]
  },
  "request_id": "req_006"
}
```

#### Error Cases

| 情况 | code |
|---|---|
| Project 不存在 | NOT_FOUND |
| 输入太短 | VALIDATION_ERROR |
| AI 超时 | AI_TIMEOUT |
| JSON 解析失败 | AI_OUTPUT_INVALID |

---

## 8.4 Concept API

### GET /api/v1/projects/:project_id/concepts

获取项目概念列表。

#### Response

```json
{
  "success": true,
  "data": {
    "concepts": [
      {
        "id": "concept_uuid",
        "name": "学习路径设计",
        "description": "为不同用户设计阶段化学习路径的机制。",
        "source": "ai_recommended",
        "status": "accepted",
        "layer": "method",
        "confidence": null,
        "created_at": "2026-05-06T00:00:00Z"
      }
    ]
  },
  "request_id": "req_007"
}
```

---

### PUT /api/v1/projects/:project_id/concepts

批量确认 / 编辑概念。

#### Request

```json
{
  "concepts": [
    {
      "id": "concept_uuid_1",
      "name": "用户画像",
      "description": "目标用户的需求、能力水平和动机。",
      "status": "confirmed",
      "layer": "object"
    },
    {
      "name": "学习目标",
      "description": "用户希望通过产品达成的学习结果。",
      "source": "manual_added",
      "status": "confirmed",
      "layer": "object"
    }
  ],
  "deleted_concept_ids": ["concept_uuid_deleted"]
}
```

#### Behavior

1. 更新已有 concepts；
2. 新建没有 id 的 concepts；
3. 删除或归档 deleted_concept_ids；
4. Project.status = concepts_confirmed；
5. 写入 concept_confirm_complete 事件。

#### Response

```json
{
  "success": true,
  "data": {
    "project_id": "project_uuid",
    "concepts": [
      {
        "id": "concept_uuid_1",
        "name": "用户画像",
        "status": "confirmed",
        "layer": "object"
      },
      {
        "id": "concept_uuid_new",
        "name": "学习目标",
        "status": "confirmed",
        "layer": "object"
      }
    ]
  },
  "request_id": "req_008"
}
```

#### Validation

- 至少保留 3 个 confirmed concepts；
- 同一项目下概念名称不可重复；
- name 不可为空。

---

## 8.5 Void Detection API

### POST /api/v1/projects/:project_id/detect-voids

调用 AI 执行空洞检测。

#### Request

```json
{
  "force": false,
  "options": {
    "max_voids": 5,
    "include_relations": true
  }
}
```

#### Behavior

1. 获取 Project；
2. 获取 confirmed concepts；
3. 验证概念数量 >= 3；
4. 调用 void_detection prompt；
5. 解析输出；
6. 保存 voids 和 candidates；
7. 可选保存 relations；
8. Project.status = diagnosis_completed；
9. Project.overall_diagnosis = output.overall_diagnosis；
10. 写入 AiCallLog；
11. 写入 diagnosis_complete 事件。

#### Response

```json
{
  "success": true,
  "data": {
    "project_id": "project_uuid",
    "overall_diagnosis": "当前方案已经覆盖产品形态、用户对象、基础功能和增长渠道，但缺少学习效果闭环、学习路径设计和留存机制。",
    "voids": [
      {
        "id": "void_uuid_1",
        "title": "学习路径设计缺失",
        "void_type": "bridge",
        "severity": 5,
        "related_concepts": ["用户画像", "课程内容"],
        "explanation": "你知道目标用户是谁，也知道课程内容是什么，但缺少不同用户如何逐步完成学习的中间结构。",
        "consequence_if_missing": "课程容易变成内容堆叠，难以形成持续学习体验。",
        "status": "open",
        "candidates": [
          {
            "id": "candidate_uuid_1",
            "name": "学习路径设计",
            "description": "根据用户水平、目标和反馈，为用户设计阶段化学习路线的机制。",
            "why_needed": "它连接用户画像和课程内容，让课程不只是内容集合，而是可执行的学习过程。",
            "connects_to": ["用户画像", "课程内容"],
            "action_suggestion": "先定义不同用户分层，再为每层设计阶段目标和课程顺序。",
            "status": "suggested"
          }
        ]
      }
    ],
    "next_steps": [
      "优先补全学习效果闭环。",
      "再补全学习路径设计。",
      "最后设计订阅制下的留存机制。"
    ]
  },
  "request_id": "req_009"
}
```

#### Error Cases

| 情况 | code | message |
|---|---|---|
| confirmed concepts 少于 3 个 | VALIDATION_ERROR | At least 3 confirmed concepts are required. |
| AI 超时 | AI_TIMEOUT | Void detection timed out. |
| 输出格式错误 | AI_OUTPUT_INVALID | AI output did not match schema. |

---

## 8.6 Diagnosis API

### GET /api/v1/projects/:project_id/diagnosis

一次性获取结果页所需数据。

#### Response

```json
{
  "success": true,
  "data": {
    "project": {
      "id": "project_uuid",
      "title": "AI 教育产品方案",
      "goal": "我想做一个面向成人学习者的 AI 教育产品。",
      "scenario_type": "startup_product",
      "status": "diagnosis_completed",
      "overall_diagnosis": "当前方案已经覆盖产品形态、用户对象、基础功能和增长渠道，但缺少学习效果闭环、学习路径设计和留存机制。"
    },
    "concepts": [
      {
        "id": "concept_uuid_1",
        "name": "用户画像",
        "description": "目标用户的需求、能力水平和动机。",
        "source": "user_explicit",
        "status": "confirmed",
        "layer": "object"
      }
    ],
    "voids": [
      {
        "id": "void_uuid_1",
        "title": "学习路径设计缺失",
        "void_type": "bridge",
        "severity": 5,
        "related_concepts": ["用户画像", "课程内容"],
        "explanation": "...",
        "consequence_if_missing": "...",
        "status": "open",
        "helpful_count": 0,
        "not_helpful_count": 0,
        "candidates": [
          {
            "id": "candidate_uuid_1",
            "name": "学习路径设计",
            "description": "...",
            "why_needed": "...",
            "connects_to": ["用户画像", "课程内容"],
            "action_suggestion": "...",
            "status": "suggested"
          }
        ]
      }
    ],
    "relations": [],
    "latest_report": null
  },
  "request_id": "req_010"
}
```

---

## 8.7 Candidate API

### POST /api/v1/candidates/:candidate_id/action

对候选概念执行操作。

#### Request

```json
{
  "action": "accept",
  "comment": "这个概念确实补上了我方案中的缺口。"
}
```

#### action 可选值

```text
accept
reject
save
replace_request
```

#### accept Behavior

1. Candidate.status = accepted；
2. 创建 Concept；
3. Candidate.concept_id = created Concept.id；
4. 记录 Feedback：target_type = candidate，value = accepted；
5. 记录 EventLog：candidate_accept。

#### Response: accept

```json
{
  "success": true,
  "data": {
    "candidate": {
      "id": "candidate_uuid_1",
      "name": "学习路径设计",
      "status": "accepted",
      "concept_id": "concept_uuid_new"
    },
    "concept": {
      "id": "concept_uuid_new",
      "name": "学习路径设计",
      "description": "根据用户水平、目标和反馈，为用户设计阶段化学习路线的机制。",
      "source": "ai_recommended",
      "status": "accepted",
      "layer": "method"
    }
  },
  "request_id": "req_011"
}
```

#### Response: reject

```json
{
  "success": true,
  "data": {
    "candidate": {
      "id": "candidate_uuid_1",
      "name": "学习路径设计",
      "status": "rejected"
    }
  },
  "request_id": "req_012"
}
```

---

## 8.8 Feedback API

### POST /api/v1/feedback

提交用户反馈。

#### Request

```json
{
  "project_id": "project_uuid",
  "target_type": "void",
  "target_id": "void_uuid_1",
  "value": "helpful",
  "comment": "这个空洞确实说中了问题。"
}
```

#### Behavior

1. 保存 Feedback；
2. 若 target_type = void 且 value = helpful，void.helpful_count + 1；
3. 若 value = not_helpful，void.not_helpful_count + 1；
4. 写入 EventLog：void_helpful_click 或 void_not_helpful_click。

#### Response

```json
{
  "success": true,
  "data": {
    "feedback": {
      "id": "feedback_uuid",
      "target_type": "void",
      "target_id": "void_uuid_1",
      "value": "helpful",
      "created_at": "2026-05-06T00:30:00Z"
    }
  },
  "request_id": "req_013"
}
```

---

## 8.9 Report API

### POST /api/v1/projects/:project_id/generate-report

生成诊断报告。

#### Request

```json
{
  "format": "markdown",
  "force": false
}
```

#### Behavior

1. 获取 project、concepts、voids、candidates；
2. 调用 report_generation prompt；
3. 保存 Report；
4. Project.status = report_generated；
5. 写入 EventLog：report_generate。

#### Response

```json
{
  "success": true,
  "data": {
    "report": {
      "id": "report_uuid",
      "project_id": "project_uuid",
      "title": "AI 教育产品方案概念空洞诊断报告",
      "summary": "当前方案的关键缺口是学习效果闭环、学习路径设计和留存机制。",
      "markdown_content": "# 概念空洞诊断报告\n\n## 1. 项目目标\n...",
      "version": 1,
      "created_at": "2026-05-06T00:35:00Z"
    }
  },
  "request_id": "req_014"
}
```

---

### GET /api/v1/projects/:project_id/report/latest

获取最新报告。

#### Response

```json
{
  "success": true,
  "data": {
    "report": {
      "id": "report_uuid",
      "title": "AI 教育产品方案概念空洞诊断报告",
      "summary": "当前方案的关键缺口是学习效果闭环、学习路径设计和留存机制。",
      "markdown_content": "# 概念空洞诊断报告\n...",
      "version": 1,
      "created_at": "2026-05-06T00:35:00Z"
    }
  },
  "request_id": "req_015"
}
```

---

### POST /api/v1/reports/:report_id/copy-event

记录报告复制事件。

#### Request

```json
{
  "project_id": "project_uuid"
}
```

#### Response

```json
{
  "success": true,
  "data": {
    "event_name": "report_copy"
  },
  "request_id": "req_016"
}
```

---

## 8.10 Event API

### POST /api/v1/events

前端通用埋点接口。

#### Request

```json
{
  "project_id": "project_uuid",
  "event_name": "start_diagnosis_click",
  "event_props": {
    "source": "landing_page",
    "button_text": "开始空洞诊断"
  },
  "page_url": "https://app.example.com/",
  "referrer": "https://example.com"
}
```

#### Response

```json
{
  "success": true,
  "data": {
    "event_id": "event_uuid"
  },
  "request_id": "req_017"
}
```

---

# 9. AI 输出 JSON Schema

## 9.1 Concept Extraction Output Schema

```json
{
  "type": "object",
  "required": ["project_summary", "concepts", "initial_observation"],
  "properties": {
    "project_summary": { "type": "string" },
    "initial_observation": { "type": "string" },
    "concepts": {
      "type": "array",
      "minItems": 3,
      "maxItems": 20,
      "items": {
        "type": "object",
        "required": ["name", "description", "source", "layer", "confidence"],
        "properties": {
          "name": { "type": "string" },
          "description": { "type": "string" },
          "source": {
            "type": "string",
            "enum": ["user_explicit", "ai_extracted"]
          },
          "layer": {
            "type": "string",
            "enum": ["object", "method", "meta", "meta_meta", "unknown"]
          },
          "confidence": {
            "type": "number",
            "minimum": 0,
            "maximum": 1
          },
          "source_quote": { "type": "string" }
        }
      }
    }
  }
}
```

---

## 9.2 Void Detection Output Schema

```json
{
  "type": "object",
  "required": ["overall_diagnosis", "voids", "next_steps"],
  "properties": {
    "overall_diagnosis": { "type": "string" },
    "voids": {
      "type": "array",
      "minItems": 3,
      "maxItems": 5,
      "items": {
        "type": "object",
        "required": [
          "title",
          "void_type",
          "severity",
          "related_concepts",
          "why_this_is_a_void",
          "consequence_if_missing",
          "candidates"
        ],
        "properties": {
          "title": { "type": "string" },
          "void_type": {
            "type": "string",
            "enum": ["bridge", "symmetry", "mechanism", "causal", "meta", "unknown"]
          },
          "severity": {
            "type": "integer",
            "minimum": 1,
            "maximum": 5
          },
          "related_concepts": {
            "type": "array",
            "items": { "type": "string" }
          },
          "why_this_is_a_void": { "type": "string" },
          "consequence_if_missing": { "type": "string" },
          "candidates": {
            "type": "array",
            "minItems": 1,
            "maxItems": 3,
            "items": {
              "type": "object",
              "required": ["name", "description", "why_needed", "connects_to", "action_suggestion"],
              "properties": {
                "name": { "type": "string" },
                "description": { "type": "string" },
                "why_needed": { "type": "string" },
                "connects_to": {
                  "type": "array",
                  "items": { "type": "string" }
                },
                "action_suggestion": { "type": "string" }
              }
            }
          }
        }
      }
    },
    "next_steps": {
      "type": "array",
      "items": { "type": "string" }
    }
  }
}
```

---

# 10. 状态流转

## 10.1 Project 状态流转

```text
draft
→ concepts_extracted
→ concepts_confirmed
→ diagnosis_completed
→ report_generated
```

异常状态不单独进入 status，通过 logs 和 error response 表达。

## 10.2 Concept 状态流转

```text
draft
→ confirmed
→ accepted
→ archived
```

AI 推荐概念：

```text
Candidate.accepted
→ Concept.created(status = accepted, source = ai_recommended)
```

## 10.3 Void 状态流转

```text
open
→ resolved
→ ignored
```

MVP v0.1 中，Void 是否 resolved 可简化处理：只要其任一 Candidate 被 accepted，即可将 Void.status 更新为 resolved。

## 10.4 Candidate 状态流转

```text
suggested
→ accepted
→ rejected
→ saved
→ replaced
```

---

# 11. 指标计算

## 11.1 Aha Rate

```sql
SELECT
  COUNT(DISTINCT project_id) FILTER (WHERE value = 'helpful')::float
  / NULLIF(COUNT(DISTINCT project_id), 0) AS aha_rate
FROM feedback
WHERE target_type = 'void';
```

更准确版本：

```text
Aha Rate = 至少有一个 void_helpful_click 的完成诊断项目数 / diagnosis_completed 项目数
```

## 11.2 Candidate Accept Rate

```text
Candidate Accept Rate = 至少接受一个 Candidate 的项目数 / diagnosis_completed 项目数
```

## 11.3 Report Copy Rate

```text
Report Copy Rate = 触发 report_copy 的项目数 / report_view 项目数
```

---

# 12. MVP 实现优先级

## 12.1 Must Have Tables

MVP 必须实现：

- sessions
- projects
- concepts
- voids
- candidates
- reports
- feedback
- event_logs
- ai_call_logs

## 12.2 Should Have Tables

可以建表但前端不一定完整使用：

- users
- relations

## 12.3 Must Have APIs

MVP 必须实现：

```text
POST /sessions
POST /projects
GET /projects/:id
POST /projects/:id/extract-concepts
PUT /projects/:id/concepts
POST /projects/:id/detect-voids
GET /projects/:id/diagnosis
POST /candidates/:id/action
POST /feedback
POST /projects/:id/generate-report
GET /projects/:id/report/latest
POST /events
```

## 12.4 Can Delay APIs

可延后到 v0.2：

```text
GET /projects
PATCH /projects/:id
GET /projects/:id/concepts
POST /reports/:id/copy-event
```

---

# 13. Release Checklist

## 13.1 Schema Checklist

- [ ] migration 可执行；
- [ ] Project 创建成功；
- [ ] Concepts 可批量保存；
- [ ] Voids 与 Candidates 可保存；
- [ ] Candidate accept 后可创建 Concept；
- [ ] Report 可保存；
- [ ] Feedback 可保存；
- [ ] EventLog 可保存；
- [ ] AiCallLog 可保存。

## 13.2 API Checklist

- [ ] 所有 P0 API 返回统一格式；
- [ ] 错误响应统一；
- [ ] request_id 全链路可见；
- [ ] AI 接口超时可处理；
- [ ] AI JSON 格式错误可重试或修复；
- [ ] 前端能完成完整闭环。

## 13.3 Data Quality Checklist

- [ ] 同项目概念不重复；
- [ ] 每个 Void 至少一个 Candidate；
- [ ] 每个 Candidate 绑定 Void；
- [ ] diagnosis_completed 项目必须有至少 3 个 Void；
- [ ] report_generated 项目必须有 Report；
- [ ] feedback 能关联到具体 target。

---

# 14. 未来扩展预留

## 14.1 v0.2：历史项目与重新诊断

新增或增强：

- project_versions；
- diagnosis_runs；
- report_versions；
- concept_history。

## 14.2 v0.3：领域模板

新增：

- scenario_templates；
- void_patterns；
- concept_pattern_library。

## 14.3 v0.4：个人长期概念空间

新增：

- user_concept_space；
- global_concepts；
- user_concept_edges；
- concept_evolution_events。

## 14.4 v0.5：团队协作

新增：

- teams；
- team_members；
- workspaces；
- comments；
- permissions。

---

# 15. 结论

Concept Void v0.1 的数据库与 API 设计必须服务于一个最小产品闭环：

```text
Project
→ Concepts
→ Voids
→ Candidates
→ Report
→ Feedback
```

其中最核心的结构是：

```text
Void 是诊断对象。
Candidate 是补全建议。
Concept 是用户确认后的认知对象。
Feedback 是产品学习信号。
AiCallLog 是质量追踪基础。
```

MVP 阶段不要过早构建复杂知识图谱或长期认知空间。先把“空洞检测是否说中用户问题”验证出来，再逐步扩展到历史项目、场景模板、团队图谱和 LLMOS 级认知运行时。

