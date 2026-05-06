# 概念棱镜 / Concept Void 研发任务拆解与 Sprint Backlog v0.1

## 0. 文档信息

**产品名称**：概念棱镜 / Concept Void  
**版本目标**：MVP v0.1  
**文档类型**：研发任务拆解 / Sprint Backlog  
**周期建议**：4 周，2 个 Sprint，每个 Sprint 2 周  
**核心目标**：完成“输入复杂想法 → 抽取概念 → 检测空洞 → 推荐候选概念 → 生成报告”的最小闭环。  
**北极星指标**：Aha Rate，即用户认为至少一个空洞“有帮助 / 说中了”的比例。

---

# 1. MVP 研发目标

## 1.1 MVP 必须打通的最小闭环

```text
Landing Page
→ 输入页
→ AI 概念抽取
→ 概念确认
→ AI 空洞检测
→ 诊断结果页
→ 空洞详情
→ 候选概念接受 / 忽略
→ 诊断报告生成
→ 复制报告
→ 用户反馈埋点
```

## 1.2 MVP 成功定义

MVP 上线后，用户应该可以完成以下完整任务：

> 输入一个复杂想法，系统指出 3—5 个关键认知空洞，并为每个空洞推荐候选概念，用户可以查看解释、接受候选概念，并复制一份诊断报告。

## 1.3 MVP 不做范围

以下内容不进入 v0.1：

- 复杂 3D 概念星图；
- 团队协作；
- 企业知识库接入；
- 多项目长期概念空间；
- 支付系统；
- PDF 高级导出；
- 插件市场；
- 复杂图数据库；
- 完整登录权限体系；
- 复杂领域知识图谱。

---

# 2. 技术栈建议

## 2.1 前端

| 模块 | 技术建议 |
|---|---|
| Web 框架 | Next.js / React |
| UI 组件 | shadcn/ui / Tailwind CSS |
| 状态管理 | React state / Zustand，MVP 可先轻量处理 |
| 图谱展示 | React Flow 或 D3.js，v0.1 可选轻量图 |
| 表单 | React Hook Form / Zod |
| Markdown 渲染 | react-markdown |

## 2.2 后端

| 模块 | 技术建议 |
|---|---|
| API | Next.js API Routes 或 FastAPI |
| 数据库 | PostgreSQL / Supabase |
| ORM | Prisma / SQLAlchemy |
| AI 调用 | OpenAI / Claude / 可替换 LLM Provider |
| 异步任务 | MVP 可同步调用，v0.2 再引入队列 |
| 日志 | Server logs + 简单 request trace |

## 2.3 数据与分析

| 模块 | 技术建议 |
|---|---|
| 产品埋点 | PostHog / Mixpanel / 自建 events 表 |
| 错误监控 | Sentry |
| AI 输出日志 | prompt、response、latency、error、user feedback |
| 反馈数据 | void_helpful、candidate_accept、report_copy |

---

# 3. 研发模块拆解

MVP 拆成 9 个 Epic：

| Epic ID | Epic 名称 | 优先级 | 说明 |
|---|---|---|---|
| E0 | 项目基础设施 | P0 | 初始化项目、环境、部署、基础组件 |
| E1 | 首页与输入流程 | P0 | Landing、输入页、表单校验 |
| E2 | AI 概念抽取 | P0 | 从用户输入抽取概念 |
| E3 | 概念确认与编辑 | P0 | 用户确认 AI 抽取结果 |
| E4 | AI 空洞检测 | P0 | 生成 3—5 个结构空洞 |
| E5 | 诊断结果与空洞详情 | P0 | 展示空洞、推荐概念、解释 |
| E6 | 报告生成与复制 | P0 | 生成 Markdown 诊断报告 |
| E7 | 数据模型与存储 | P0 | Project、Concept、Void、Candidate、Report |
| E8 | 埋点、反馈与质量监控 | P0 | Aha Rate、候选接受率、错误追踪 |
| E9 | 轻量概念图可视化 | P1 | 2D 概念图，非 v0.1 阻塞项 |

---

# 4. Sprint 规划总览

## Sprint 0：准备期，2—3 天

目标：完成项目初始化、技术选型、原型确认、AI 输出格式确认。

## Sprint 1：核心输入与 AI 诊断，2 周

目标：打通“输入 → 概念抽取 → 概念确认 → 空洞检测”的核心链路。

## Sprint 2：结果展示、报告、反馈与上线，2 周

目标：完成“诊断结果 → 空洞详情 → 候选概念操作 → 报告生成 → 埋点 → MVP 上线”。

## Sprint 3：v0.2 增强，后续 2 周

目标：根据真实用户反馈，增强输出质量、图谱展示、历史项目、重新诊断。

---

# 5. Sprint 0：准备期 Backlog

## Sprint 0 目标

完成研发启动准备，保证 Sprint 1 可以无阻塞推进。

## Sprint 0 任务列表

| Ticket ID | 任务 | Owner | 优先级 | 估点 | 依赖 | 验收标准 |
|---|---|---|---|---:|---|---|
| CV-000 | 确认 MVP 范围冻结 | PM | P0 | 1 | PRD | v0.1 范围、非范围、成功指标确认 |
| CV-001 | 初始化代码仓库 | FE/BE | P0 | 2 | 无 | repo 初始化，README、分支策略、lint 配置完成 |
| CV-002 | 确认技术栈 | Tech Lead | P0 | 1 | CV-000 | Next.js / DB / AI provider / 埋点方案确认 |
| CV-003 | 环境变量与密钥管理 | BE | P0 | 2 | CV-001 | 本地、测试、生产环境变量可配置 |
| CV-004 | 数据模型初稿 | BE | P0 | 2 | PRD | Project、Concept、Void、Candidate、Report 表结构草案完成 |
| CV-005 | AI 输出 JSON Schema 设计 | AI/BE | P0 | 3 | PRD | 概念抽取、空洞检测、报告生成的 JSON Schema 完成 |
| CV-006 | Figma 低保真原型 | Designer/PM | P0 | 3 | PRD | 首页、输入页、概念确认页、结果页、报告页低保真完成 |
| CV-007 | 埋点事件表确认 | PM/Data | P0 | 2 | PRD | 事件名、触发时机、属性定义完成 |
| CV-008 | 部署流水线初版 | DevOps/BE | P1 | 2 | CV-001 | 测试环境可访问 |

## Sprint 0 DoD

- 研发环境可跑；
- 数据模型初稿确认；
- AI JSON Schema 确认；
- 核心页面低保真确认；
- Sprint 1 tickets 可直接进入开发。

---

# 6. Sprint 1：核心输入与 AI 诊断

## Sprint 1 目标

打通 MVP 的前半段核心链路：

```text
首页
→ 输入页
→ 提交复杂想法
→ AI 概念抽取
→ 概念确认 / 编辑
→ AI 空洞检测
```

## Sprint 1 交付物

- 首页可访问；
- 输入页可提交；
- AI 可以抽取概念；
- 用户可以确认和编辑概念；
- 后端可以生成空洞检测结果；
- 数据可以保存到数据库；
- 基础错误处理可用。

---

## Epic E0：项目基础设施

### CV-101：前端应用骨架

**优先级**：P0  
**Owner**：FE  
**估点**：3  
**依赖**：CV-001

**任务描述**：

搭建前端页面路由与基础布局。

**子任务**：

- 初始化 Next.js App Router；
- 配置 Tailwind；
- 接入基础 UI 组件；
- 创建 Layout、Header、Footer；
- 创建页面路由：`/`、`/new`、`/projects/[id]/concepts`、`/projects/[id]/results`。

**验收标准**：

- 本地可访问所有基础路由；
- 页面无明显样式错误；
- 基础组件可复用。

---

### CV-102：后端 API 骨架

**优先级**：P0  
**Owner**：BE  
**估点**：3  
**依赖**：CV-001

**任务描述**：

搭建 API 基础结构。

**子任务**：

- 创建 API route 目录；
- 添加统一错误返回结构；
- 添加 request id；
- 添加基础 health check；
- 添加 LLM provider wrapper 初版。

**验收标准**：

- `/api/health` 返回正常；
- API 错误格式统一；
- 可以通过 wrapper 调用模型测试接口。

---

### CV-103：数据库初始化与 Prisma Schema

**优先级**：P0  
**Owner**：BE  
**估点**：5  
**依赖**：CV-004

**任务描述**：

实现核心数据模型。

**表结构**：

- Project；
- Concept；
- Relation；
- Void；
- Candidate；
- Report；
- EventLog。

**验收标准**：

- 数据库 migration 可执行；
- 本地 seed 成功；
- Project 及相关实体可创建、查询、更新。

---

## Epic E1：首页与输入流程

### CV-110：首页 Landing Page

**优先级**：P0  
**Owner**：FE / Designer  
**估点**：3  
**依赖**：CV-101

**任务描述**：

实现 MVP 首页，清晰解释产品价值。

**页面模块**：

- Hero 标题；
- 副标题；
- CTA；
- 示例输入；
- 示例输出；
- 适用场景。

**核心文案**：

```text
你的复杂想法，究竟缺了什么？
输入你的产品方案、论文框架或研究问题，Concept Void 帮你发现关键认知空洞、缺失概念和下一步补全路径。
```

**验收标准**：

- CTA 点击进入 `/new`；
- 页面能在 10 秒内表达核心价值；
- 移动端基本可读。

---

### CV-111：新建诊断输入页

**优先级**：P0  
**Owner**：FE  
**估点**：5  
**依赖**：CV-101

**任务描述**：

实现用户输入复杂想法的表单。

**字段**：

| 字段 | 类型 | 必填 |
|---|---|---|
| 项目名称 | input | 否 |
| 项目目标 | textarea | 是 |
| 已有概念 | tag input / textarea | 否 |
| 当前困惑 | textarea | 否 |
| 场景类型 | select | 否 |

**验收标准**：

- 项目目标少于 20 字时提示补充；
- 支持手动添加已有概念；
- 支持示例填充；
- 提交后创建 Project 并进入概念抽取流程。

---

### CV-112：创建 Project API

**优先级**：P0  
**Owner**：BE  
**估点**：3  
**依赖**：CV-103

**接口**：

```text
POST /api/projects
GET /api/projects/:id
```

**请求字段**：

- title；
- goal；
- raw_input；
- existing_concepts；
- current_confusion；
- scenario_type。

**验收标准**：

- 可创建 Project；
- 返回 project_id；
- 输入内容完整保存；
- 错误时返回明确提示。

---

## Epic E2：AI 概念抽取

### CV-120：概念抽取 Prompt 与 JSON Schema

**优先级**：P0  
**Owner**：AI/BE  
**估点**：5  
**依赖**：CV-005

**任务描述**：

设计并测试概念抽取 prompt。

**输入**：

- project goal；
- raw input；
- existing concepts；
- current confusion；
- scenario type。

**输出 JSON Schema**：

```json
{
  "project_summary": "string",
  "concepts": [
    {
      "name": "string",
      "description": "string",
      "source": "user_explicit | ai_extracted",
      "layer": "object | method | meta | meta_meta",
      "confidence": 0.0
    }
  ],
  "initial_observation": "string"
}
```

**验收标准**：

- 对 10 个测试输入，至少 8 个能抽取 5—15 个有效概念；
- 输出符合 JSON Schema；
- 不输出过度泛化概念；
- 失败时可重试。

---

### CV-121：概念抽取 API

**优先级**：P0  
**Owner**：BE  
**估点**：5  
**依赖**：CV-102、CV-120

**接口**：

```text
POST /api/projects/:id/extract-concepts
```

**功能**：

- 调用 LLM；
- 解析 JSON；
- 保存 Concepts；
- 返回概念列表。

**验收标准**：

- API 能返回结构化 concepts；
- Concepts 保存到数据库；
- LLM JSON 解析失败时自动修复或重试一次；
- 返回 latency 和 request_id 方便调试。

---

### CV-122：概念抽取 Loading 与错误状态

**优先级**：P0  
**Owner**：FE  
**估点**：2  
**依赖**：CV-121

**任务描述**：

实现前端调用概念抽取 API 的交互状态。

**验收标准**：

- 提交后显示 loading；
- 成功后进入概念确认页；
- 失败后用户内容不丢失；
- 可点击重试。

---

## Epic E3：概念确认与编辑

### CV-130：概念确认页 UI

**优先级**：P0  
**Owner**：FE  
**估点**：5  
**依赖**：CV-121

**任务描述**：

展示 AI 抽取的概念，允许用户确认、删除、编辑、新增。

**功能**：

- 概念卡片；
- 层级标签；
- 编辑概念名称；
- 编辑描述；
- 删除概念；
- 新增概念；
- 一键确认全部。

**验收标准**：

- 用户可以编辑所有概念；
- 至少保留 3 个概念才能继续；
- 少于 3 个概念有提示；
- 点击“检测空洞”后进入空洞检测流程。

---

### CV-131：概念更新 API

**优先级**：P0  
**Owner**：BE  
**估点**：3  
**依赖**：CV-103

**接口**：

```text
PUT /api/projects/:id/concepts
```

**功能**：

- 批量更新 concepts；
- 支持新增、删除、编辑；
- 更新 concept status 为 confirmed。

**验收标准**：

- 前端修改后能保存；
- 数据库状态正确；
- 删除概念不会造成诊断异常。

---

## Epic E4：AI 空洞检测

### CV-140：空洞检测 Prompt 与 JSON Schema

**优先级**：P0  
**Owner**：AI/BE/PM  
**估点**：8  
**依赖**：CV-120、CV-130

**任务描述**：

设计空洞检测 prompt，并确保输出具体、可解释、可展示。

**输入**：

- project goal；
- confirmed concepts；
- scenario type；
- current confusion。

**输出 JSON Schema**：

```json
{
  "overall_diagnosis": "string",
  "voids": [
    {
      "title": "string",
      "void_type": "bridge | symmetry | mechanism | causal | meta",
      "severity": 1,
      "related_concepts": ["string"],
      "why_this_is_a_void": "string",
      "consequence_if_missing": "string",
      "candidates": [
        {
          "name": "string",
          "description": "string",
          "why_needed": "string",
          "connects_to": ["string"],
          "action_suggestion": "string"
        }
      ]
    }
  ],
  "next_steps": ["string"]
}
```

**质量约束**：

- 每次输出 3—5 个空洞；
- 每个空洞必须绑定已有概念，Meta Void 可绑定整体结构；
- 每个空洞必须说明“不补会怎样”；
- 候选概念不能只是泛泛大词；
- 候选概念必须说明结构价值。

**验收标准**：

- 10 个测试案例中，至少 7 个输出被 PM 判断为“可用”；
- JSON 格式稳定；
- 输出内容可直接渲染到结果页。

---

### CV-141：空洞检测 API

**优先级**：P0  
**Owner**：BE  
**估点**：5  
**依赖**：CV-140、CV-131

**接口**：

```text
POST /api/projects/:id/detect-voids
```

**功能**：

- 获取 confirmed concepts；
- 调用 LLM；
- 解析 voids 与 candidates；
- 保存 Void 和 Candidate；
- 返回诊断结果。

**验收标准**：

- 可以生成并保存 3—5 个 Void；
- 每个 Void 至少有 1 个 Candidate；
- 失败时返回可理解错误；
- 自动记录 prompt、response、latency。

---

### CV-142：空洞检测前端触发与状态管理

**优先级**：P0  
**Owner**：FE  
**估点**：3  
**依赖**：CV-141

**任务描述**：

用户点击“检测认知空洞”后，调用空洞检测 API 并跳转结果页。

**验收标准**：

- 有 loading 状态；
- 有失败重试；
- 成功后进入结果页；
- 不重复提交请求。

---

## Sprint 1 DoD

Sprint 1 完成时，应满足：

- 用户能从首页进入输入页；
- 用户能提交复杂想法；
- AI 能抽取概念；
- 用户能确认和编辑概念；
- AI 能生成空洞检测结果；
- 后端能保存 Project、Concept、Void、Candidate；
- 基础错误处理可用；
- 至少 10 个内部测试案例跑通。

---

# 7. Sprint 2：结果展示、报告与上线

## Sprint 2 目标

打通 MVP 的后半段核心链路：

```text
诊断结果页
→ 空洞详情页
→ 候选概念操作
→ 报告生成
→ 复制报告
→ 用户反馈
→ 埋点统计
→ MVP 测试上线
```

## Sprint 2 交付物

- 诊断结果页；
- 空洞详情侧边栏；
- 候选概念接受 / 忽略；
- Markdown 报告页；
- 复制报告；
- 用户反馈；
- 核心埋点；
- MVP 测试环境上线。

---

## Epic E5：诊断结果与空洞详情

### CV-201：诊断结果页 UI

**优先级**：P0  
**Owner**：FE / Designer  
**估点**：8  
**依赖**：CV-141

**页面结构**：

- 顶部：总体判断；
- 左侧：已确认概念列表；
- 中间：关键空洞卡片列表；
- 右侧：选中空洞详情；
- 底部：生成报告按钮。

**空洞卡片字段**：

- 空洞标题；
- 空洞类型；
- 重要性；
- 相关概念；
- 简短解释；
- 推荐概念摘要。

**验收标准**：

- 能展示 3—5 个空洞；
- 点击空洞可打开详情；
- 页面在无图谱情况下也能完整表达价值；
- 移动端可基本查看。

---

### CV-202：空洞详情侧边栏

**优先级**：P0  
**Owner**：FE  
**估点**：5  
**依赖**：CV-201

**内容**：

- 空洞名称；
- 类型解释；
- 为什么这是空洞；
- 不补会怎样；
- 连接的已有概念；
- 候选概念列表；
- 下一步建议；
- 有帮助 / 没帮助反馈。

**验收标准**：

- 用户能清楚理解“为什么缺”；
- 候选概念可操作；
- 反馈按钮可用。

---

### CV-203：Void 与 Candidate 查询 API

**优先级**：P0  
**Owner**：BE  
**估点**：3  
**依赖**：CV-141

**接口**：

```text
GET /api/projects/:id/diagnosis
```

**返回**：

- project；
- confirmed concepts；
- voids；
- candidates；
- overall diagnosis；
- next steps。

**验收标准**：

- 结果页可一次性拉取所需数据；
- 返回结构稳定；
- 空数据有合理处理。

---

## Epic E6：候选概念操作与 Commit

### CV-210：候选概念接受 / 忽略

**优先级**：P0  
**Owner**：FE/BE  
**估点**：5  
**依赖**：CV-202

**任务描述**：

用户可以对候选概念执行接受、忽略、暂存。

**接口**：

```text
POST /api/candidates/:id/action
```

**操作类型**：

- accept；
- reject；
- save。

**行为**：

- accept 后 Candidate 状态变为 accepted；
- 同时创建或更新对应 Concept，source = ai_recommended，status = accepted；
- reject 后 Candidate 状态变为 rejected；
- save 后 Candidate 状态变为 saved。

**验收标准**：

- 用户操作后状态即时更新；
- 接受概念后可以在概念列表中看到；
- 操作可埋点；
- 避免重复接受同一候选概念。

---

### CV-211：候选概念“换一个”占位能力

**优先级**：P1  
**Owner**：FE/BE/AI  
**估点**：3  
**依赖**：CV-210

**任务描述**：

MVP 可先实现轻量版本：用户点击“换一个”后，记录反馈，并提示后续版本支持重新生成。

**验收标准**：

- 按钮存在；
- 点击后记录 candidate_replace 事件；
- 不阻塞主流程。

---

## Epic E7：报告生成与复制

### CV-220：报告生成 Prompt

**优先级**：P0  
**Owner**：AI/BE/PM  
**估点**：5  
**依赖**：CV-141

**任务描述**：

基于诊断结果生成可复制的 Markdown 报告。

**报告结构**：

```text
# 概念空洞诊断报告

## 1. 项目目标
## 2. 已识别概念
## 3. 总体判断
## 4. 关键空洞
## 5. 推荐候选概念
## 6. 下一步建议
```

**验收标准**：

- 报告语言自然；
- 结构清晰；
- 可直接复制给他人；
- 不堆砌术语；
- 每个空洞都有解释和建议。

---

### CV-221：报告生成 API

**优先级**：P0  
**Owner**：BE  
**估点**：5  
**依赖**：CV-220

**接口**：

```text
POST /api/projects/:id/generate-report
GET /api/projects/:id/report
```

**功能**：

- 获取诊断结果；
- 调用报告生成 prompt；
- 保存 Report；
- 返回 Markdown 内容。

**验收标准**：

- 报告可生成；
- 报告保存到数据库；
- 重复生成可覆盖或创建新版本，MVP 可覆盖；
- 失败有重试。

---

### CV-222：报告页 UI 与复制功能

**优先级**：P0  
**Owner**：FE  
**估点**：5  
**依赖**：CV-221

**功能**：

- Markdown 渲染；
- 一键复制；
- 返回诊断结果；
- 复制成功提示。

**验收标准**：

- 报告可读；
- 复制按钮可用；
- 复制后触发 report_copy 埋点；
- 移动端可读。

---

## Epic E8：埋点、反馈与质量监控

### CV-230：事件埋点基础设施

**优先级**：P0  
**Owner**：FE/BE/Data  
**估点**：5  
**依赖**：CV-007

**任务描述**：

实现前端核心事件埋点与后端记录。

**核心事件**：

- landing_view；
- start_diagnosis_click；
- input_submit；
- concept_extract_complete；
- concept_confirm_complete；
- diagnosis_start；
- diagnosis_complete；
- void_helpful_click；
- void_not_helpful_click；
- candidate_accept；
- candidate_reject；
- report_view；
- report_copy。

**验收标准**：

- 事件可在后台查看；
- 每个事件包含 project_id、session_id、timestamp；
- 不阻塞主流程。

---

### CV-231：Void 有帮助 / 没帮助反馈

**优先级**：P0  
**Owner**：FE/BE  
**估点**：3  
**依赖**：CV-202、CV-230

**任务描述**：

用户可以对每个空洞反馈是否有帮助。

**验收标准**：

- 每个空洞详情中有反馈按钮；
- 点击后状态更新；
- 事件记录 void_id；
- 用户可看到反馈成功提示。

---

### CV-232：AI 调用日志与错误监控

**优先级**：P0  
**Owner**：BE  
**估点**：5  
**依赖**：CV-121、CV-141、CV-221

**任务描述**：

记录 AI 调用质量，方便排查和优化。

**记录字段**：

- request_id；
- project_id；
- prompt_type；
- model；
- input tokens；
- output tokens；
- latency；
- success / failure；
- error message；
- raw response，可按隐私策略决定是否存储。

**验收标准**：

- 概念抽取、空洞检测、报告生成均有日志；
- 失败可追踪；
- 不泄露用户隐私到不必要的日志中。

---

## Epic E9：轻量概念图可视化，P1

### CV-240：轻量概念图 UI

**优先级**：P1  
**Owner**：FE  
**估点**：8  
**依赖**：CV-203

**任务描述**：

用 React Flow 或 D3 展示轻量概念图。

**图形规则**：

- 已有概念：实心节点；
- 推荐概念：虚线节点；
- 已接受概念：高亮节点；
- 关系：连线；
- 空洞：以卡片或虚线区域表达。

**验收标准**：

- 可展示概念节点；
- 可展示候选概念节点；
- 点击节点可查看解释；
- 如果开发时间不足，该任务可顺延到 v0.2。

---

## Sprint 2 DoD

Sprint 2 完成时，应满足：

- 用户能看到诊断结果；
- 用户能查看空洞详情；
- 用户能接受 / 忽略候选概念；
- 用户能生成报告；
- 用户能复制报告；
- 核心埋点可用；
- AI 调用日志可追踪；
- 20 个内部测试案例跑通；
- MVP 可部署到测试环境；
- 可以邀请第一批用户试用。

---

# 8. Sprint 3：v0.2 增强 Backlog

Sprint 3 不进入 v0.1 必交付，但建议作为下一阶段待办。

| Ticket ID | 任务 | 优先级 | 估点 | 说明 |
|---|---|---|---:|---|
| CV-301 | 历史项目列表 | P0 | 5 | 用户可查看过往诊断 |
| CV-302 | 重新诊断 | P0 | 5 | 用户添加概念后重新检测空洞 |
| CV-303 | 诊断前后对比 | P1 | 8 | 展示概念补全前后变化 |
| CV-304 | 场景模板：创业产品 | P0 | 5 | 提供产品诊断预设模板 |
| CV-305 | 场景模板：论文框架 | P1 | 5 | 提供论文框架诊断模板 |
| CV-306 | 概念关系可编辑 | P1 | 5 | 用户可修正 AI 关系判断 |
| CV-307 | PDF 导出 | P1 | 5 | 高级报告导出功能 |
| CV-308 | 登录与账号系统 | P0 | 8 | 保存项目需要账号 |
| CV-309 | Pro 付费墙占位 | P1 | 3 | 显示高级功能入口 |
| CV-310 | 候选概念重新生成 | P1 | 5 | 支持“换一个”真正重新生成 |
| CV-311 | 输出质量评测集 | P0 | 5 | 建立标准测试案例与评分表 |
| CV-312 | 领域空洞模板库 v0.1 | P1 | 8 | 创业、产品、论文、学习四类模板 |

---

# 9. 测试计划

## 9.1 功能测试

| 模块 | 测试点 |
|---|---|
| 首页 | CTA、文案、响应式 |
| 输入页 | 表单校验、示例填充、提交 |
| 概念抽取 | 输出格式、概念数量、错误处理 |
| 概念确认 | 新增、编辑、删除、确认 |
| 空洞检测 | 空洞数量、类型、解释质量 |
| 结果页 | 展示完整、详情打开、候选操作 |
| 报告页 | 生成、渲染、复制 |
| 埋点 | 事件触发、属性完整 |

## 9.2 AI 输出质量测试

准备至少 20 个测试输入：

| 类型 | 数量 |
|---|---:|
| 创业产品 idea | 6 |
| 产品功能方案 | 5 |
| 论文 / 白皮书框架 | 5 |
| 学习路径问题 | 2 |
| 故意输入很少 / 很乱 | 2 |

### AI 输出评分维度

| 维度 | 评分 |
|---|---|
| 概念抽取准确性 | 1—5 |
| 空洞具体性 | 1—5 |
| 推荐概念价值 | 1—5 |
| 解释清晰度 | 1—5 |
| 是否产生 Aha 感 | 1—5 |

MVP 内部通过标准：

- 平均分 >= 3.8；
- Aha 感平均分 >= 3.5；
- 严重幻觉案例 <= 10%。

## 9.3 边界测试

| 边界情况 | 预期处理 |
|---|---|
| 输入过短 | 提示补充 |
| 没有已有概念 | 自动抽取 |
| 概念少于 3 个 | 阻止继续或强提醒 |
| 概念超过 20 个 | 提示选择核心概念 |
| LLM 超时 | 自动重试一次 |
| LLM JSON 格式错误 | 尝试修复，失败提示重试 |
| 空洞结果过泛 | 触发二次具体化 prompt |
| 用户重复点击提交 | 防重复请求 |

---

# 10. Release Checklist

## 10.1 产品流程

- [ ] 首页可访问；
- [ ] CTA 可进入输入页；
- [ ] 用户可提交复杂想法；
- [ ] AI 可抽取概念；
- [ ] 用户可确认概念；
- [ ] AI 可检测空洞；
- [ ] 结果页可展示空洞；
- [ ] 空洞详情可查看；
- [ ] 候选概念可接受 / 忽略；
- [ ] 报告可生成；
- [ ] 报告可复制。

## 10.2 AI 质量

- [ ] 20 个测试案例全部跑完；
- [ ] JSON 输出稳定；
- [ ] 空洞不泛泛而谈；
- [ ] 候选概念有结构解释；
- [ ] 报告语言可读；
- [ ] 失败重试可用。

## 10.3 数据与埋点

- [ ] landing_view；
- [ ] start_diagnosis_click；
- [ ] input_submit；
- [ ] concept_extract_complete；
- [ ] concept_confirm_complete；
- [ ] diagnosis_complete；
- [ ] void_helpful_click；
- [ ] candidate_accept；
- [ ] report_copy。

## 10.4 稳定性

- [ ] API 有错误处理；
- [ ] LLM 超时有提示；
- [ ] 用户输入不会丢失；
- [ ] 移动端基本可用；
- [ ] Sentry 或错误日志可用；
- [ ] 测试环境可访问。

---

# 11. 研发排期建议

## 11.1 4 周 MVP 排期

| 周期 | 重点 | 交付 |
|---|---|---|
| Week 0 | 准备期 | 技术栈、Schema、Prompt、低保真原型 |
| Week 1 | 输入与概念抽取 | 首页、输入页、Project API、概念抽取 API |
| Week 2 | 概念确认与空洞检测 | 概念确认页、空洞检测 API、数据保存 |
| Week 3 | 结果与报告 | 结果页、详情页、候选操作、报告生成 |
| Week 4 | 埋点、测试、上线 | 埋点、错误处理、20 个测试案例、测试环境上线 |

## 11.2 人力配置建议

### 最小团队

| 角色 | 人数 | 职责 |
|---|---:|---|
| Product / Founder | 1 | 产品方向、测试案例、AI 质量判断 |
| Full-stack Engineer | 1 | 前后端主开发 |
| AI / Backend Engineer | 0.5—1 | Prompt、LLM API、数据结构 |
| Designer | 0.5 | 低保真、高保真、UI 规范 |

### 更理想团队

| 角色 | 人数 | 职责 |
|---|---:|---|
| PM | 1 | PRD、验收、用户测试 |
| FE | 1 | 页面与交互 |
| BE | 1 | API、DB、LLM 调用 |
| AI Engineer | 1 | Prompt、输出质量、评测集 |
| Designer | 1 | 体验与视觉 |
| QA | 0.5 | 测试与回归 |

---

# 12. 研发风险与缓解

## 12.1 风险：AI 输出不稳定

**表现**：JSON 解析失败，空洞泛化，推荐概念质量波动。

**缓解**：

- 使用严格 JSON Schema；
- 增加 output repair；
- 建立 20 个标准测试案例；
- Prompt 加强“必须绑定已有概念”；
- 对过泛输出进行二次具体化。

## 12.2 风险：前端流程过重

**表现**：用户输入、确认、诊断步骤过多，导致流失。

**缓解**：

- 示例填充；
- 一键确认全部；
- Loading 中展示“正在检测结构空洞”；
- 首次体验尽量少登录。

## 12.3 风险：图谱耗时影响 MVP

**表现**：可视化开发占用大量时间，但核心价值还没验证。

**缓解**：

- v0.1 图谱降级为 P1；
- 先做空洞报告；
- 图谱只做轻量节点列表或简单关系图。

## 12.4 风险：用户不理解空洞概念

**表现**：用户不知道“Bridge Void”“Meta Void”是什么意思。

**缓解**：

- 前端优先用中文解释；
- 类型名作为辅助，不作为主表达；
- 卡片标题直接写“你缺少学习效果闭环”；
- 详情里解释类型。

---

# 13. Backlog 优先级汇总

## P0：MVP 必须完成

| Ticket ID | 任务 |
|---|---|
| CV-101 | 前端应用骨架 |
| CV-102 | 后端 API 骨架 |
| CV-103 | 数据库初始化与 Prisma Schema |
| CV-110 | 首页 Landing Page |
| CV-111 | 新建诊断输入页 |
| CV-112 | 创建 Project API |
| CV-120 | 概念抽取 Prompt 与 JSON Schema |
| CV-121 | 概念抽取 API |
| CV-122 | 概念抽取 Loading 与错误状态 |
| CV-130 | 概念确认页 UI |
| CV-131 | 概念更新 API |
| CV-140 | 空洞检测 Prompt 与 JSON Schema |
| CV-141 | 空洞检测 API |
| CV-142 | 空洞检测前端触发 |
| CV-201 | 诊断结果页 UI |
| CV-202 | 空洞详情侧边栏 |
| CV-203 | Void 与 Candidate 查询 API |
| CV-210 | 候选概念接受 / 忽略 |
| CV-220 | 报告生成 Prompt |
| CV-221 | 报告生成 API |
| CV-222 | 报告页 UI 与复制功能 |
| CV-230 | 事件埋点基础设施 |
| CV-231 | Void 有帮助 / 没帮助反馈 |
| CV-232 | AI 调用日志与错误监控 |

## P1：可顺延到 v0.2

| Ticket ID | 任务 |
|---|---|
| CV-211 | 候选概念“换一个”占位能力 |
| CV-240 | 轻量概念图 UI |
| CV-301 | 历史项目列表 |
| CV-302 | 重新诊断 |
| CV-304 | 场景模板：创业产品 |
| CV-311 | 输出质量评测集 |

## P2：后续增强

| Ticket ID | 任务 |
|---|---|
| CV-303 | 诊断前后对比 |
| CV-305 | 场景模板：论文框架 |
| CV-306 | 概念关系可编辑 |
| CV-307 | PDF 导出 |
| CV-309 | Pro 付费墙占位 |
| CV-310 | 候选概念重新生成 |
| CV-312 | 领域空洞模板库 v0.1 |

---

# 14. 最小上线版本定义

如果研发时间被压缩，最小上线版本可以进一步裁剪为：

## Must Have

- 输入页；
- AI 概念抽取；
- 概念确认；
- AI 空洞检测；
- 诊断结果页；
- 报告复制；
- Aha Rate 反馈按钮。

## Should Have

- 首页完整包装；
- 候选概念接受 / 忽略；
- AI 调用日志；
- 基础错误处理。

## Could Have

- 轻量图谱；
- 报告页美化；
- 历史项目；
- 候选概念重新生成。

## Won't Have in v0.1

- 团队协作；
- 支付；
- PDF 导出；
- 3D 图谱；
- 企业知识库。

---

# 15. 结论

Concept Void v0.1 的研发目标不是做一个功能完整的知识管理工具，而是快速验证一个核心产品闭环：

```text
用户输入复杂想法
→ AI 抽取已有概念
→ AI 发现结构空洞
→ 用户产生“原来我缺的是这个”的瞬间
→ 用户接受候选概念或复制报告
```

研发优先级必须始终围绕这个闭环排序：

```text
空洞检测质量 > 解释清晰度 > 报告可用性 > 可视化效果
```

只要这个闭环成立，后续的历史项目、概念空间、团队协作、领域模板和 LLMOS 运行时能力才有继续扩展的意义。

