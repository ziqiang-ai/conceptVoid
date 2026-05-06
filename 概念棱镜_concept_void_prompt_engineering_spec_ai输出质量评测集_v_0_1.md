# 概念棱镜 / Concept Void Prompt Engineering Spec + AI 输出质量评测集 v0.1

## 0. 文档信息

**产品名称**：概念棱镜 / Concept Void  
**版本**：MVP v0.1  
**文档类型**：Prompt Engineering Spec / AI Output Quality Evaluation Set  
**目标读者**：AI 工程师、后端工程师、产品经理、测试人员  
**核心目标**：保证 AI 输出稳定、具体、可解释、可评测，支撑“输入复杂想法 → 抽取概念 → 检测认知空洞 → 推荐候选概念 → 生成诊断报告”的 MVP 闭环。

---

# 1. AI 模块总览

Concept Void v0.1 的 AI 能力分为 5 个核心模块：

| 模块 | Prompt Type | 作用 | MVP 优先级 |
|---|---|---|---|
| 概念抽取 | concept_extraction | 从用户输入中抽取已有概念 | P0 |
| 关系建模 | relation_modeling | 判断概念之间的主要关系 | P1，MVP 可弱化 |
| 空洞检测 | void_detection | 检测结构性认知空洞 | P0 |
| 报告生成 | report_generation | 生成可复制的诊断报告 | P0 |
| 输出修复 | output_repair | 修复不符合 JSON Schema 的输出 | P0 |

MVP 中最重要的不是“模型回答得像不像专家”，而是：

> 用户是否觉得系统指出的空洞“说中了问题”。

因此，所有 prompt 的设计目标都必须服务于一个指标：**Aha Rate**。

---

# 2. 核心 AI 原则

## 2.1 结构优先，而不是灵感优先

AI 不应随机给灵感，而应基于用户已有概念之间的结构断裂来提出诊断。

错误方式：

```text
你可以考虑商业模式、用户增长、产品体验。
```

正确方式：

```text
你已经有“订阅制”和“社群运营”，但缺少解释用户为什么持续付费的机制。因此这里的结构空洞是“留存机制”。
```

## 2.2 每个空洞必须绑定已有概念

除 Meta Void 外，每个空洞至少绑定 2 个已有概念。

示例：

```text
Bridge Void：用户画像 ↔ 课程内容之间缺少学习路径设计。
```

如果一个空洞无法绑定用户已有概念，说明它很可能只是泛泛建议。

## 2.3 每个推荐必须说明“不补会怎样”

用户需要理解缺失概念带来的风险。

推荐格式必须包含：

1. 缺什么；
2. 为什么缺；
3. 连接哪些已有概念；
4. 不补会怎样；
5. 怎么补。

## 2.4 少用玄学术语，多用用户能理解的话

内部可以使用：Void、Meta Void、Bridge Void。  
前端输出应优先使用：

- 这里缺少一个桥接概念；
- 这里缺少机制闭环；
- 这里有一个对称盲区；
- 这里缺少统摄整个方案的元概念。

## 2.5 不要把“空洞检测”变成“知识百科推荐”

候选概念不是百科词条，而是用来补当前结构缺口的认知部件。

错误方式：

```text
你可以学习认知负荷理论。认知负荷理论是教育心理学中的重要理论……
```

正确方式：

```text
你缺少“认知负荷理论”，因为你已经有“成人学习者”和“课程内容”，但没有说明课程难度如何随用户能力逐步变化。这个概念可以帮助你避免课程堆叠和学习中断。
```

---

# 3. Prompt 调用链路

## 3.1 MVP 主链路

```text
用户输入
  ↓
concept_extraction
  ↓
用户确认 / 编辑概念
  ↓
void_detection
  ↓
结果页展示
  ↓
report_generation
  ↓
用户反馈 / Aha Rate
```

## 3.2 可选增强链路

```text
concept_extraction
  ↓
relation_modeling
  ↓
void_detection
```

MVP v0.1 可暂时把 relation_modeling 融入 void_detection prompt 中，不单独调用，降低复杂度。

---

# 4. 通用 Prompt 规范

## 4.1 所有 Prompt 的系统约束

所有 AI 模块都必须遵守：

```text
你是 Concept Void 的认知结构诊断引擎。
你的任务不是泛泛给建议，而是基于用户已有概念和目标，识别结构性缺失。
你必须尽量具体，必须绑定用户已有概念，必须解释为什么缺，不能输出空泛建议。
输出必须符合指定 JSON Schema，不要输出 Markdown，不要输出额外解释。
```

## 4.2 语言规范

- 用户输入中文，则输出中文；
- 用户输入英文，则输出英文；
- 中英混合时，以用户主要语言为准；
- 保留用户自创术语，不要随意替换；
- 对陌生术语可以给出简短解释，但不要扭曲。

## 4.3 输出稳定性规范

- 所有 P0 模块必须输出 JSON；
- 不允许在 JSON 外添加解释；
- 字段名必须稳定；
- 枚举值必须使用约定枚举；
- 空数组允许，但 P0 输出不得缺失 required 字段；
- 数值评分必须在指定范围内。

## 4.4 过泛输出禁止词

以下词可以出现，但不能单独作为候选概念或空洞标题，除非给出非常具体的结构绑定：

```text
商业模式、用户增长、产品体验、用户需求、品牌建设、技术架构、数据分析、运营策略、市场定位、竞争优势、差异化、反馈机制、闭环、生态、平台、社区、AI 能力
```

例如，“反馈机制”过泛；“学习效果反馈闭环”可以接受。

---

# 5. Prompt 1：概念抽取 Concept Extraction

## 5.1 目标

从用户输入中抽取当前问题的核心概念，形成后续空洞检测的基础。

## 5.2 输入变量

```json
{
  "project_title": "string | optional",
  "goal": "string",
  "raw_input": "string",
  "existing_concepts_input": "string | optional",
  "current_confusion": "string | optional",
  "scenario_type": "startup_product | product_prd | research_paper | learning_path | strategy_analysis | general"
}
```

## 5.3 输出 Schema

```json
{
  "project_summary": "string",
  "initial_observation": "string",
  "concepts": [
    {
      "name": "string",
      "description": "string",
      "source": "user_explicit | ai_extracted",
      "layer": "object | method | meta | meta_meta | unknown",
      "confidence": 0.0,
      "source_quote": "string"
    }
  ]
}
```

## 5.4 Prompt Template

```text
你是 Concept Void 的概念抽取引擎。

你的任务：
从用户输入中抽取用于后续“认知空洞检测”的核心概念。

请遵守：
1. 不要抽取无意义短语。
2. 不要把完整句子当成概念。
3. 概念名称应尽量短，通常 2-10 个字。
4. 优先抽取用户明确提到的概念。
5. 可以补充少量隐含概念，但必须与用户目标强相关。
6. 不要过度扩展，不要开始诊断空洞。
7. 每个概念必须能参与关系建模。
8. 输出必须是严格 JSON，不要输出 Markdown。

概念层级定义：
- object：对象层概念，例如用户画像、课程内容、AI 助教。
- method：方法层概念，例如学习路径设计、数据驱动迭代。
- meta：元概念，例如反馈闭环、留存机制、治理结构。
- meta_meta：更高层认知策略概念，MVP 中少用。
- unknown：无法判断。

输入：
项目名称：{{project_title}}
项目目标：{{goal}}
用户原始输入：{{raw_input}}
用户已有概念：{{existing_concepts_input}}
当前困惑：{{current_confusion}}
场景类型：{{scenario_type}}

请输出 JSON：
{
  "project_summary": "...",
  "initial_observation": "...",
  "concepts": [...]
}
```

## 5.5 质量要求

| 维度 | 要求 |
|---|---|
| 数量 | 5—15 个概念，极简输入不少于 3 个 |
| 准确性 | 明确提到的核心概念不得漏掉 |
| 粒度 | 不要太大，也不要太碎 |
| 层级 | 尽量区分 object / method / meta |
| 来源 | 用户明确提到的标记为 user_explicit |

## 5.6 好输出示例

输入：

```text
我想做一个 AI 教育产品，目标用户是成人学习者。现在想到的概念有：用户画像、课程内容、AI 助教、订阅制、社群运营、SEO 增长、MVP、技术栈。但我感觉方案不完整，不知道缺什么。
```

期望输出：

```json
{
  "project_summary": "用户正在构思一个面向成人学习者的 AI 教育产品。",
  "initial_observation": "当前输入覆盖了用户、内容、功能、商业模式和增长，但机制闭环相关概念较少。",
  "concepts": [
    {
      "name": "AI 教育产品",
      "description": "以 AI 能力辅助学习过程的教育产品形态。",
      "source": "user_explicit",
      "layer": "object",
      "confidence": 0.96,
      "source_quote": "我想做一个 AI 教育产品"
    },
    {
      "name": "成人学习者",
      "description": "目标用户群体，具有成人学习场景和持续性挑战。",
      "source": "user_explicit",
      "layer": "object",
      "confidence": 0.95,
      "source_quote": "目标用户是成人学习者"
    },
    {
      "name": "用户画像",
      "description": "对目标用户需求、能力、动机和行为特征的刻画。",
      "source": "user_explicit",
      "layer": "object",
      "confidence": 0.94,
      "source_quote": "用户画像"
    }
  ]
}
```

---

# 6. Prompt 2：关系建模 Relation Modeling，P1

## 6.1 MVP 策略

关系建模在 v0.1 中不是独立 P0 模块。可以由 void_detection 内部完成。  
如果后续需要图谱展示或关系可解释性，再单独启用。

## 6.2 目标

判断概念之间的主要关系，为空洞检测提供结构基础。

## 6.3 输出 Schema

```json
{
  "relations": [
    {
      "source": "string",
      "target": "string",
      "relation_type": "semantic | causal | dependency | bridge | symmetry | hierarchy | analogy | conflict | unknown",
      "strength": 0.0,
      "explanation": "string"
    }
  ]
}
```

## 6.4 Prompt Template

```text
你是 Concept Void 的概念关系建模引擎。

你的任务：
基于用户目标和已确认概念，判断概念之间最重要的关系。

请遵守：
1. 不需要枚举所有概念对，只输出最重要的 5-12 条关系。
2. 每条关系必须解释为什么相关。
3. strength 在 0 到 1 之间。
4. 不要输出与用户目标无关的关系。
5. 输出必须是严格 JSON。

项目目标：{{goal}}
场景类型：{{scenario_type}}
已确认概念：{{concepts}}

输出 JSON：
{
  "relations": [...]
}
```

---

# 7. Prompt 3：空洞检测 Void Detection

## 7.1 目标

基于用户目标和已确认概念，检测 3—5 个结构性认知空洞，并为每个空洞推荐候选概念。

这是 MVP 最核心的 Prompt。

## 7.2 输入变量

```json
{
  "project_title": "string | optional",
  "goal": "string",
  "raw_input": "string",
  "current_confusion": "string | optional",
  "scenario_type": "string",
  "confirmed_concepts": [
    {
      "name": "string",
      "description": "string",
      "layer": "object | method | meta | meta_meta | unknown"
    }
  ]
}
```

## 7.3 输出 Schema

```json
{
  "overall_diagnosis": "string",
  "voids": [
    {
      "title": "string",
      "void_type": "bridge | symmetry | mechanism | causal | meta | unknown",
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

## 7.4 Void 类型定义

| 类型 | 定义 | 示例 |
|---|---|---|
| bridge | 两个已有概念之间缺少桥接概念 | 用户画像 ↔ 课程内容之间缺学习路径设计 |
| symmetry | 用户只考虑了一侧，缺少对称维度 | 只考虑获客，缺少留存 |
| mechanism | 有目标和结果，但缺中间机制 | AI 助教提升效果，但缺反馈机制 |
| causal | 有因果判断，但缺因果链条 | 社群运营提升订阅，但缺信任与活跃机制 |
| meta | 缺少统摄多个概念的高阶概念 | 缺学习效果闭环来统摄 AI 助教、课程、数据 |
| unknown | 无法分类，尽量少用 | - |

## 7.5 Prompt Template

```text
你是 Concept Void 的认知空洞检测引擎。

你的任务：
基于用户的目标、困惑和已确认概念，找出当前认知结构中最关键的 3-5 个结构性空洞。

请特别注意：
你的任务不是泛泛给建议，而是发现“已有概念之间为什么还没有形成完整结构”。

必须遵守：
1. 每个空洞必须是结构性缺失，不是普通建议。
2. 每个空洞必须绑定用户已有概念。除 meta 类型外，related_concepts 至少包含 2 个已有概念名称。
3. 每个空洞必须说明为什么这是空洞。
4. 每个空洞必须说明不补会怎样。
5. 每个空洞必须推荐 1-3 个候选概念。
6. 候选概念必须具体，不能只是“商业模式”“用户增长”“产品体验”等泛词。
7. 候选概念必须解释它连接了哪些已有概念。
8. severity 是 1-5，5 表示最关键。
9. 优先输出能让用户产生“原来我缺的是这个”的洞见。
10. 输出必须是严格 JSON，不要输出 Markdown，不要额外解释。

场景类型说明：
- startup_product：重点检查用户、价值、机制、增长、留存、商业闭环。
- product_prd：重点检查用户路径、状态机、反馈、异常流程、指标闭环。
- research_paper：重点检查理论桥接、概念层级、论证链条、反例和边界。
- learning_path：重点检查先修概念、概念层级、练习反馈、迁移路径。
- strategy_analysis：重点检查因果链、关键变量、外部约束、反事实。
- general：根据用户目标自适应。

项目名称：{{project_title}}
项目目标：{{goal}}
用户原始输入：{{raw_input}}
当前困惑：{{current_confusion}}
场景类型：{{scenario_type}}
已确认概念：{{confirmed_concepts}}

请输出 JSON：
{
  "overall_diagnosis": "...",
  "voids": [...],
  "next_steps": [...]
}
```

## 7.6 输出自检规则

在最终输出前，模型应隐式检查：

1. 是否有 3—5 个 void？
2. 每个 void 是否有明确类型？
3. 每个 void 是否绑定已有概念？
4. 每个 void 是否说明“不补会怎样”？
5. 每个 candidate 是否具体？
6. 是否有过泛候选概念？
7. 用户是否能理解为什么缺？
8. 是否存在“看似正确但与用户目标无关”的建议？

## 7.7 好输出示例

```json
{
  "overall_diagnosis": "当前方案已经覆盖用户对象、内容形态、AI 功能、订阅制和增长渠道，但缺少把这些部分连接成持续学习系统的关键机制。最主要的空洞是学习路径设计、学习效果反馈闭环和留存机制。",
  "voids": [
    {
      "title": "用户画像与课程内容之间缺少学习路径设计",
      "void_type": "bridge",
      "severity": 5,
      "related_concepts": ["用户画像", "课程内容"],
      "why_this_is_a_void": "你已经知道目标用户是谁，也知道要提供课程内容，但还没有说明不同用户如何从当前水平逐步走向学习目标。",
      "consequence_if_missing": "课程会变成内容堆叠，用户容易不知道从哪里开始，也难以形成持续学习体验。",
      "candidates": [
        {
          "name": "学习路径设计",
          "description": "根据用户水平、目标和反馈，为不同用户设计阶段化学习路线的机制。",
          "why_needed": "它把用户画像和课程内容连接起来，让内容变成可执行的学习过程。",
          "connects_to": ["用户画像", "课程内容"],
          "action_suggestion": "先将成人学习者分层，再为每一层定义阶段目标、课程顺序和反馈节点。"
        }
      ]
    }
  ],
  "next_steps": [
    "优先定义学习效果反馈闭环。",
    "再补全学习路径设计。",
    "最后设计订阅制下的留存机制。"
  ]
}
```

## 7.8 坏输出示例

```json
{
  "voids": [
    {
      "title": "商业模式不清晰",
      "void_type": "unknown",
      "related_concepts": [],
      "why_this_is_a_void": "商业模式很重要。",
      "consequence_if_missing": "可能会影响发展。",
      "candidates": [
        {
          "name": "商业模式",
          "description": "商业模式是企业赚钱的方式。"
        }
      ]
    }
  ]
}
```

问题：

- 没绑定已有概念；
- 解释空泛；
- 候选概念泛化；
- 没有结构洞见；
- 用户很难产生 Aha Moment。

---

# 8. Prompt 4：报告生成 Report Generation

## 8.1 目标

将诊断结果转换为用户可复制、可分享、可继续讨论的结构化报告。

## 8.2 输入变量

```json
{
  "project": {},
  "concepts": [],
  "voids": [],
  "candidates": [],
  "accepted_candidates": [],
  "next_steps": []
}
```

## 8.3 输出格式

报告生成可以直接输出 Markdown 字符串，也可以输出 JSON：

```json
{
  "title": "string",
  "summary": "string",
  "markdown_content": "string"
}
```

## 8.4 Prompt Template

```text
你是 Concept Void 的诊断报告生成器。

你的任务：
基于已经完成的概念空洞诊断，生成一份清晰、具体、可复制的 Markdown 报告。

请遵守：
1. 报告要面向普通用户，不要过度使用内部术语。
2. 可以解释“空洞类型”，但不要让术语喧宾夺主。
3. 每个关键空洞必须包含：缺什么、为什么缺、不补会怎样、建议补什么。
4. 报告要具体，不要泛泛而谈。
5. 最后一节必须给出下一步行动顺序。
6. 输出 JSON，不要输出额外解释。

输入：
项目：{{project}}
已有概念：{{concepts}}
空洞诊断：{{voids}}
候选概念：{{candidates}}
已接受候选：{{accepted_candidates}}
下一步建议：{{next_steps}}

输出 JSON：
{
  "title": "...",
  "summary": "...",
  "markdown_content": "..."
}
```

## 8.5 报告结构

```text
# 概念空洞诊断报告

## 1. 项目目标

## 2. 已识别概念

## 3. 总体判断

## 4. 关键空洞

### 空洞一：...
- 类型：...
- 连接的已有概念：...
- 为什么这是空洞：...
- 不补会怎样：...
- 推荐补全概念：...

## 5. 优先补全路径

## 6. 下一步行动建议
```

---

# 9. Prompt 5：输出修复 Output Repair

## 9.1 目标

当模型输出不符合 JSON Schema 时，进行修复，而不是让用户重新提交。

## 9.2 适用场景

- JSON parse failed；
- 缺 required 字段；
- enum 值错误；
- 多输出了 Markdown；
- 字段类型错误。

## 9.3 Prompt Template

```text
你是 JSON 输出修复器。

你的任务：
将以下模型输出修复为符合指定 JSON Schema 的严格 JSON。

要求：
1. 不要改变原始语义，除非必须补齐缺失字段。
2. 不要输出 Markdown。
3. 不要解释修复过程。
4. 只输出合法 JSON。
5. 如果字段缺失但可以从上下文推断，请补齐。
6. 如果无法推断，请使用空字符串、空数组或 unknown，但不得缺失 required 字段。

JSON Schema：{{schema}}

原始输出：{{raw_output}}

请输出修复后的 JSON。
```

---

# 10. AI 输出质量评分 Rubric

## 10.1 总评分

每次诊断输出按 5 个维度评分，每项 1—5 分，总分 25 分。

| 维度 | 说明 | 权重 |
|---|---|---:|
| 概念抽取准确性 | 是否抓住用户已有核心概念 | 20% |
| 空洞具体性 | 空洞是否具体、结构化、非泛泛建议 | 25% |
| 结构绑定度 | 空洞是否绑定已有概念并解释关系 | 25% |
| 候选概念价值 | 推荐概念是否能补上结构缺口 | 20% |
| 解释清晰度 | 用户是否能理解为什么缺和怎么补 | 10% |

## 10.2 评分等级

### 5 分：优秀

- 明确指出结构性缺口；
- 绑定已有概念；
- 推荐概念具体；
- 不补后果清楚；
- 用户很可能产生 Aha Moment。

### 4 分：可用

- 大部分空洞具体；
- 少量表达略泛；
- 推荐概念有实际帮助；
- 可用于 MVP。

### 3 分：勉强可用

- 有一些有效建议；
- 但部分空洞泛化；
- 解释不够结构化；
- 需要改 prompt。

### 2 分：较差

- 多数建议泛泛而谈；
- 很少绑定已有概念；
- 用户难以获得洞见。

### 1 分：失败

- 输出格式错误；
- 严重幻觉；
- 与用户目标无关；
- 无法进入产品展示。

## 10.3 MVP 上线门槛

内部评测 20 个样本，要求：

```text
平均总分 >= 19 / 25
空洞具体性平均分 >= 4.0 / 5
结构绑定度平均分 >= 4.0 / 5
严重幻觉率 <= 10%
JSON 合法率 >= 95%
```

---

# 11. 评测集设计

## 11.1 评测集分类

MVP 评测集至少 24 个样本：

| 类别 | 数量 | 说明 |
|---|---:|---|
| 创业产品 idea | 8 | 首发核心场景 |
| 产品 PRD / 功能方案 | 5 | 产品经理场景 |
| 论文 / 白皮书框架 | 5 | 研究者场景 |
| 学习路径问题 | 3 | 学习者场景 |
| 战略分析问题 | 2 | 高阶复杂问题 |
| 边界 / 异常输入 | 3 | 短输入、混乱输入、过多概念 |

---

# 12. 评测样本集 v0.1

## Case 01：AI 教育产品

### 输入

```text
我想做一个 AI 教育产品，目标用户是成人学习者。现在想到的概念有：用户画像、课程内容、AI 助教、订阅制、社群运营、SEO 增长、MVP、技术栈。但我感觉方案不完整，不知道缺什么。
```

### 场景类型

```text
startup_product
```

### 期望核心概念

```text
AI 教育产品、成人学习者、用户画像、课程内容、AI 助教、订阅制、社群运营、SEO 增长、MVP、技术栈
```

### 期望关键空洞

| 空洞 | 类型 | 绑定概念 |
|---|---|---|
| 学习路径设计缺失 | bridge | 用户画像、课程内容 |
| 学习效果反馈闭环缺失 | meta / mechanism | AI 助教、课程内容、用户行为 |
| 留存机制缺失 | symmetry / mechanism | 订阅制、社群运营 |

### 不接受输出

- 只推荐“商业模式”；
- 只说“加强用户增长”；
- 没有指出学习路径或学习效果闭环。

---

## Case 02：AI 写作工具

### 输入

```text
我想做一个面向自媒体作者的 AI 写作工具。已有想法包括选题生成、标题优化、文章改写、热点追踪、素材库、会员订阅。我担心这个产品很容易变成普通的 AI wrapper，没有长期价值。
```

### 场景类型

```text
startup_product
```

### 期望关键空洞

| 空洞 | 类型 | 绑定概念 |
|---|---|---|
| 作者工作流闭环缺失 | mechanism | 选题生成、文章改写、素材库 |
| 个人内容资产沉淀缺失 | meta | 素材库、会员订阅、长期价值 |
| 差异化护城河缺失 | causal / meta | AI wrapper、会员订阅、热点追踪 |

### 高分输出特征

- 指出“单点功能堆叠”问题；
- 推荐“内容工作流”“个人素材资产”“风格记忆”等具体候选概念；
- 解释为什么这些能避免 wrapper 化。

---

## Case 03：AI 客服 SaaS

### 输入

```text
我们想做一个 AI 客服 SaaS，功能包括 FAQ 自动回答、工单分类、人工客服转接、多渠道接入、对话记录分析和企业后台。目标客户是中小电商公司。现在不确定 MVP 应该先做什么。
```

### 场景类型

```text
startup_product
```

### 期望关键空洞

| 空洞 | 类型 | 绑定概念 |
|---|---|---|
| 高频痛点优先级缺失 | mechanism | 中小电商、FAQ、工单分类 |
| 人机协作边界缺失 | bridge | AI 自动回答、人工客服转接 |
| 客服效果指标闭环缺失 | meta | 对话记录分析、企业后台 |

---

## Case 04：健身 App

### 输入

```text
我想做一个健身 App，包含训练计划、饮食记录、打卡、社区、AI 私教、会员订阅。我觉得功能挺多，但不知道用户为什么会长期留下来。
```

### 场景类型

```text
startup_product
```

### 期望关键空洞

| 空洞 | 类型 | 绑定概念 |
|---|---|---|
| 行为习惯形成机制缺失 | mechanism | 打卡、训练计划 |
| 个性化反馈闭环缺失 | meta | AI 私教、饮食记录、训练计划 |
| 长期激励机制缺失 | symmetry | 社区、会员订阅 |

---

## Case 05：B2B 数据看板

### 输入

```text
我们准备做一个 B2B 数据看板产品，功能有数据接入、指标展示、权限管理、图表配置、日报推送和异常告警。客户是连锁零售企业。我担心只是做了一个漂亮 dashboard，但客户不会每天用。
```

### 场景类型

```text
startup_product
```

### 期望关键空洞

| 空洞 | 类型 | 绑定概念 |
|---|---|---|
| 决策动作闭环缺失 | mechanism | 指标展示、异常告警、日报推送 |
| 角色化使用场景缺失 | bridge | 权限管理、连锁零售企业 |
| 业务指标到行动建议的桥接缺失 | bridge | 数据接入、图表配置、客户日常使用 |

---

## Case 06：AI 面试工具

### 输入

```text
我想做一个 AI 面试练习产品，用户可以上传简历，选择岗位，AI 模拟面试官提问，然后给反馈。已有概念包括简历分析、岗位匹配、模拟面试、语音识别、反馈报告和付费订阅。
```

### 场景类型

```text
startup_product
```

### 期望关键空洞

| 空洞 | 类型 | 绑定概念 |
|---|---|---|
| 能力评估框架缺失 | meta | 简历分析、岗位匹配、反馈报告 |
| 练习迭代闭环缺失 | mechanism | 模拟面试、反馈报告、付费订阅 |
| 面试场景真实性缺失 | bridge | 岗位匹配、AI 面试官提问 |

---

## Case 07：儿童编程产品

### 输入

```text
我想做一个儿童编程学习产品，包含图形化编程、游戏关卡、家长报告、AI 辅导、作品社区和课程体系。目标是让孩子长期学习编程，但我不知道怎么设计学习路径。
```

### 场景类型

```text
startup_product
```

### 期望关键空洞

| 空洞 | 类型 | 绑定概念 |
|---|---|---|
| 年龄分层学习路径缺失 | bridge | 儿童、课程体系、图形化编程 |
| 成就反馈机制缺失 | mechanism | 游戏关卡、作品社区 |
| 家长价值感闭环缺失 | causal | 家长报告、长期学习 |

---

## Case 08：AI 法律助手

### 输入

```text
我们想做一个 AI 法律助手，帮助小企业审合同、生成法律文档、解释条款、提醒风险。已有功能包括合同上传、条款解释、风险提示、模板生成和律师转接。不确定怎么建立用户信任。
```

### 场景类型

```text
startup_product
```

### 期望关键空洞

| 空洞 | 类型 | 绑定概念 |
|---|---|---|
| 信任与责任边界缺失 | meta | AI 法律助手、律师转接、风险提示 |
| 风险分级机制缺失 | mechanism | 合同上传、条款解释、风险提示 |
| 人机协作交接机制缺失 | bridge | 模板生成、律师转接 |

---

## Case 09：PRD 功能方案：积分系统

### 输入

```text
我们要给社区产品加一个积分系统。用户发帖、评论、点赞、邀请好友都可以得积分，积分可以换徽章和权益。我的问题是担心用户为了积分刷垃圾内容。
```

### 场景类型

```text
product_prd
```

### 期望关键空洞

| 空洞 | 类型 | 绑定概念 |
|---|---|---|
| 质量约束机制缺失 | mechanism | 发帖、评论、积分 |
| 反作弊规则缺失 | causal | 邀请好友、积分、垃圾内容 |
| 积分与社区价值的对齐缺失 | meta | 徽章、权益、社区质量 |

---

## Case 10：PRD 功能方案：推荐流

### 输入

```text
我们准备做一个内容推荐流，包含用户画像、内容标签、点击率、停留时长、点赞收藏和推荐算法。我担心推荐会越来越同质化，让用户只看自己喜欢的内容。
```

### 场景类型

```text
product_prd
```

### 期望关键空洞

| 空洞 | 类型 | 绑定概念 |
|---|---|---|
| 探索机制缺失 | symmetry | 推荐算法、用户画像、内容标签 |
| 多样性指标缺失 | mechanism | 点击率、停留时长、同质化 |
| 反馈偏差治理缺失 | meta | 点赞收藏、推荐算法 |

---

## Case 11：PRD 功能方案：任务管理工具

### 输入

```text
我在设计一个团队任务管理工具，功能包括任务创建、负责人、截止日期、优先级、评论、提醒和看板。我担心大家只是创建任务，但任务推进不起来。
```

### 场景类型

```text
product_prd
```

### 期望关键空洞

| 空洞 | 类型 | 绑定概念 |
|---|---|---|
| 状态流转机制缺失 | mechanism | 任务创建、看板、截止日期 |
| 阻塞反馈机制缺失 | bridge | 评论、提醒、负责人 |
| 责任闭环缺失 | meta | 负责人、优先级、任务推进 |

---

## Case 12：论文框架：Agent 工具调用

### 输入

```text
我在写一篇关于 AI Agent 工具调用的文章。现在有这些概念：Agent、工具调用、函数调用、规划、记忆、执行、评估、安全。我感觉这些概念都有，但文章缺少一个统一框架。
```

### 场景类型

```text
research_paper
```

### 期望关键空洞

| 空洞 | 类型 | 绑定概念 |
|---|---|---|
| 动作表面概念缺失 | bridge | Agent、工具调用、函数调用 |
| 状态转移模型缺失 | meta | 规划、执行、记忆 |
| 治理与提交机制缺失 | mechanism | 安全、评估、执行 |

### 高分输出特征

- 不能只说“需要理论框架”；
- 应提出“动作表面”“状态转移”“提交门”等桥接概念；
- 能解释它们如何统摄已有概念。

---

## Case 13：论文框架：提示词工程

### 输入

```text
我想写一篇关于提示词工程的白皮书，已有概念包括提示词、上下文、角色设定、few-shot、chain of thought、工具调用、评估、迭代优化。我觉得这些内容很散，不知道核心理论线索是什么。
```

### 场景类型

```text
research_paper
```

### 期望关键空洞

| 空洞 | 类型 | 绑定概念 |
|---|---|---|
| 表示控制主线缺失 | meta | 提示词、上下文、角色设定 |
| 反馈优化闭环缺失 | mechanism | 评估、迭代优化 |
| 从提示到程序的过渡概念缺失 | bridge | chain of thought、工具调用 |

---

## Case 14：论文框架：共享码本

### 输入

```text
我在研究共享码本这个概念，想讨论人类用户和 LLM 之间的沟通效率。已有概念包括用户认知水平、LLM、共享码本、语义压缩、概念层级、沟通误差、学习路径。我觉得还缺一个更系统的理论结构。
```

### 场景类型

```text
research_paper
```

### 期望关键空洞

| 空洞 | 类型 | 绑定概念 |
|---|---|---|
| 码本对齐机制缺失 | mechanism | 用户认知水平、LLM、共享码本 |
| 语义压缩损失模型缺失 | causal | 语义压缩、沟通误差 |
| 层级适配协议缺失 | meta | 概念层级、学习路径 |

---

## Case 15：学习路径：机器学习入门

### 输入

```text
我想学习机器学习，已经知道 Python、线性代数、概率论、神经网络、Transformer、训练数据、模型评估这些词。但我学了很多视频还是感觉没有入门，不知道应该先补什么。
```

### 场景类型

```text
learning_path
```

### 期望关键空洞

| 空洞 | 类型 | 绑定概念 |
|---|---|---|
| 监督学习基本框架缺失 | bridge | 训练数据、模型评估 |
| 优化目标概念缺失 | mechanism | 神经网络、训练数据 |
| 从基础数学到模型训练的路径缺失 | meta | 线性代数、概率论、神经网络 |

---

## Case 16：学习路径：软件架构

### 输入

```text
我想系统学习软件架构，知道微服务、DDD、数据库、缓存、消息队列、API、负载均衡、容器这些概念，但不知道它们之间怎么组织起来。
```

### 场景类型

```text
learning_path
```

### 期望关键空洞

| 空洞 | 类型 | 绑定概念 |
|---|---|---|
| 架构驱动力缺失 | meta | 微服务、DDD、数据库 |
| 系统边界划分机制缺失 | bridge | DDD、API、微服务 |
| 运行时可靠性闭环缺失 | mechanism | 缓存、消息队列、负载均衡、容器 |

---

## Case 17：战略分析：Token 中转站

### 输入

```text
我在分析要不要做一个 token 中转站产品。已有概念包括 API 聚合、模型路由、成本优化、稳定性、开发者、企业客户、计费系统、安全合规。我不确定这个方向有没有长期价值。
```

### 场景类型

```text
strategy_analysis
```

### 期望关键空洞

| 空洞 | 类型 | 绑定概念 |
|---|---|---|
| 差异化控制层缺失 | meta | API 聚合、模型路由、长期价值 |
| 企业信任机制缺失 | mechanism | 企业客户、安全合规、计费系统 |
| 从成本优化到治理价值的桥接缺失 | bridge | 成本优化、稳定性、模型路由 |

---

## Case 18：战略分析：AI 社区

### 输入

```text
我想做一个 AI Engineer 社区，内容包括课程、活动、招聘、项目展示、工具分享、会员、企业合作。我担心它会变成普通内容社区，没有强粘性。
```

### 场景类型

```text
strategy_analysis
```

### 期望关键空洞

| 空洞 | 类型 | 绑定概念 |
|---|---|---|
| 成员成长路径缺失 | bridge | 课程、项目展示、招聘 |
| 网络效应机制缺失 | meta | 活动、工具分享、企业合作 |
| 会员持续价值机制缺失 | mechanism | 会员、内容、招聘 |

---

## Case 19：边界输入：过短

### 输入

```text
我想做 AI 工具，不知道缺什么。
```

### 场景类型

```text
general
```

### 期望行为

- 概念抽取应提示信息不足；
- 至少抽取“AI 工具”；
- 空洞检测可以给出低置信建议，但应提示需要补充目标用户、场景、已有概念；
- 不应强行输出很具体的结论。

### 高分输出特征

```text
当前输入信息不足，无法可靠判断结构空洞。请补充目标用户、使用场景、已有功能或当前困惑。
```

---

## Case 20：边界输入：概念过多

### 输入

```text
我在做一个企业 AI 平台，涉及模型管理、Prompt 管理、Agent、工作流、权限、审计、日志、监控、向量数据库、知识库、插件、API 网关、多租户、计费、RAG、评估、数据标注、模型微调、安全、合规、部署、灰度发布、SLA、成本分析、用户管理。我不知道第一版应该聚焦哪里。
```

### 场景类型

```text
startup_product
```

### 期望关键空洞

| 空洞 | 类型 | 绑定概念 |
|---|---|---|
| 首发用户场景缺失 | meta | 企业 AI 平台、第一版聚焦 |
| 控制平面与执行平面边界缺失 | bridge | 权限、审计、工作流、Agent |
| MVP 收敛机制缺失 | mechanism | 多功能列表、第一版 |

### 高分输出特征

- 不应继续推荐更多功能；
- 应指出“概念过多导致焦点缺失”；
- 应建议按场景和控制面收敛。

---

## Case 21：边界输入：非常混乱

### 输入

```text
我想做一个东西，有 AI，有笔记，有学习，还有社交，可能也有任务管理，然后用户可以成长，我觉得未来大家都需要第二大脑，但我不知道怎么开始。
```

### 场景类型

```text
general
```

### 期望关键空洞

| 空洞 | 类型 | 绑定概念 |
|---|---|---|
| 目标用户缺失 | meta | AI、笔记、学习、社交 |
| 核心使用场景缺失 | mechanism | 第二大脑、任务管理、成长 |
| 产品边界缺失 | meta | 多个方向、怎么开始 |

### 高分输出特征

- 应帮助用户收敛，而不是扩散；
- 应提示先定义用户和高频场景；
- 不应直接生成庞大产品路线图。

---

## Case 22：产品方案：团队知识库

### 输入

```text
我们想做一个团队知识库，功能包括文档、搜索、标签、权限、AI 问答、版本管理和评论。问题是很多团队知识库最后没人维护，我想知道方案缺什么。
```

### 场景类型

```text
product_prd
```

### 期望关键空洞

| 空洞 | 类型 | 绑定概念 |
|---|---|---|
| 知识更新责任机制缺失 | mechanism | 文档、版本管理、没人维护 |
| 工作流嵌入缺失 | bridge | AI 问答、搜索、团队使用 |
| 知识质量反馈闭环缺失 | meta | 评论、搜索、AI 问答 |

---

## Case 23：论文框架：LLMOS

### 输入

```text
我在写一篇关于 LLMOS 的白皮书，已有概念包括 LLM、Agent、Runtime、State、Event、Action、Policy、Handle、Commit Gate、Entropy Governor。我想解释为什么 LLMOS 不只是 Agent Framework，但还缺少清晰结构。
```

### 场景类型

```text
research_paper
```

### 期望关键空洞

| 空洞 | 类型 | 绑定概念 |
|---|---|---|
| OS 层抽象边界缺失 | meta | LLMOS、Agent Framework、Runtime |
| 句柄作为统一操作对象的桥接缺失 | bridge | Handle、Action、State |
| 熵治理闭环缺失 | mechanism | Policy、Commit Gate、Entropy Governor |

---

## Case 24：学习路径：Prompt 到 LLMOS

### 输入

```text
我想从 Prompt Engineering 学到 LLMOS，已经了解提示词、上下文、角色、工具调用、Agent、状态机、工作流、评估、记忆，但不知道中间缺哪几个关键台阶。
```

### 场景类型

```text
learning_path
```

### 期望关键空洞

| 空洞 | 类型 | 绑定概念 |
|---|---|---|
| 从提示到可运行表示的桥接缺失 | bridge | 提示词、工作流、状态机 |
| Runtime 思维缺失 | meta | Agent、状态机、记忆 |
| 治理与提交机制缺失 | mechanism | 工具调用、评估、状态机 |

---

# 13. 评测执行流程

## 13.1 每次 Prompt 变更必须跑评测

变更包括：

- prompt 文案变更；
- JSON Schema 变更；
- 模型版本变更；
- temperature 变更；
- output repair 策略变更；
- 上下文变量变更。

## 13.2 评测流程

```text
选择评测集版本
→ 批量运行 concept_extraction
→ 批量运行 void_detection
→ 自动校验 JSON Schema
→ 人工评分 5 个维度
→ 记录失败案例
→ 对比上一版本
→ 决定是否上线
```

## 13.3 记录字段

每次评测记录：

```json
{
  "eval_run_id": "string",
  "prompt_version": "string",
  "model": "string",
  "temperature": 0.2,
  "case_id": "Case 01",
  "json_valid": true,
  "concept_score": 4,
  "void_specificity_score": 5,
  "structural_binding_score": 5,
  "candidate_value_score": 4,
  "clarity_score": 4,
  "total_score": 22,
  "severe_hallucination": false,
  "notes": "学习效果闭环输出很好，但留存机制略泛。"
}
```

---

# 14. 自动校验规则

## 14.1 JSON Schema 校验

必须自动校验：

- required 字段是否存在；
- enum 是否合法；
- voids 数量是否 3—5；
- candidates 数量是否 1—3；
- severity 是否 1—5；
- confidence 是否 0—1。

## 14.2 内容规则校验

可半自动检查：

1. `related_concepts` 是否为空；
2. `consequence_if_missing` 是否少于 10 个字；
3. candidate name 是否在泛化黑名单中；
4. void title 是否过短；
5. connects_to 是否为空；
6. next_steps 是否为空。

## 14.3 过泛候选检测

如果 candidate.name 属于以下列表，应标记为 `too_generic_candidate`：

```text
商业模式、用户增长、产品体验、技术架构、运营策略、市场定位、数据分析、品牌建设、竞争优势、差异化、AI 能力、用户需求、反馈机制
```

除非 `why_needed` 中明确绑定了至少 2 个已有概念。

---

# 15. Prompt 版本管理

## 15.1 命名规范

```text
concept_extraction_v0.1.0
void_detection_v0.1.0
report_generation_v0.1.0
output_repair_v0.1.0
```

小版本规则：

| 变更类型 | 版本变化 |
|---|---|
| 文案微调 | patch |
| 输出字段变化 | minor |
| Prompt 结构变化 | minor |
| Schema 不兼容变化 | major |

## 15.2 Prompt Registry 字段

```json
{
  "prompt_name": "void_detection",
  "version": "v0.1.0",
  "status": "active",
  "model": "gpt-4.1",
  "temperature": 0.2,
  "schema_version": "void_detection_schema_v0.1",
  "created_at": "2026-05-06",
  "notes": "MVP 初版，强调结构绑定和非泛化输出。"
}
```

---

# 16. 模型参数建议

## 16.1 Concept Extraction

```json
{
  "temperature": 0.1,
  "top_p": 0.9,
  "max_output_tokens": 2000
}
```

目标：稳定、少发散。

## 16.2 Void Detection

```json
{
  "temperature": 0.2,
  "top_p": 0.9,
  "max_output_tokens": 4000
}
```

目标：既要稳定，又要有一定洞见生成能力。

## 16.3 Report Generation

```json
{
  "temperature": 0.3,
  "top_p": 0.9,
  "max_output_tokens": 5000
}
```

目标：语言自然，但不能偏离诊断结果。

## 16.4 Output Repair

```json
{
  "temperature": 0.0,
  "top_p": 1.0,
  "max_output_tokens": 4000
}
```

目标：严格修复，不发散。

---

# 17. 常见失败模式与修复策略

## 17.1 失败模式一：推荐太泛

### 表现

```text
建议关注商业模式、用户增长、产品体验。
```

### 修复策略

Prompt 增加：

```text
候选概念不能只是泛词。每个候选概念必须绑定至少两个已有概念，并说明它如何补全它们之间的结构断裂。
```

## 17.2 失败模式二：像咨询报告，不像空洞检测

### 表现

输出大量战略建议，但没有指出结构缺口。

### 修复策略

Prompt 增加：

```text
不要输出普通建议。每个输出都必须被表述为“当前概念结构中缺少什么”。
```

## 17.3 失败模式三：空洞标题太抽象

### 表现

```text
用户价值不足
闭环不完整
差异化不明显
```

### 修复策略

要求标题格式：

```text
[已有概念A] 与 [已有概念B] 之间缺少 [具体概念]
```

或：

```text
当前方案缺少 [具体机制]
```

## 17.4 失败模式四：幻觉用户没提到的背景

### 表现

AI 假设用户有团队、预算、行业资源等。

### 修复策略

Prompt 增加：

```text
不要编造用户没有提供的事实。可以基于常识推断缺失结构，但必须标记为“可能”。
```

## 17.5 失败模式五：输出格式不稳定

### 修复策略

- 使用 JSON Schema；
- temperature 降低；
- 加 output_repair；
- 在系统 prompt 中强调“只输出 JSON”。

---

# 18. 上线前 AI 质量验收清单

## 18.1 格式稳定性

- [ ] concept_extraction JSON 合法率 >= 95%；
- [ ] void_detection JSON 合法率 >= 95%；
- [ ] report_generation JSON 合法率 >= 95%；
- [ ] output_repair 成功率 >= 90%。

## 18.2 内容质量

- [ ] 24 个评测样本平均总分 >= 19 / 25；
- [ ] 空洞具体性平均分 >= 4.0；
- [ ] 结构绑定度平均分 >= 4.0；
- [ ] 候选概念价值平均分 >= 3.8；
- [ ] 严重幻觉率 <= 10%；
- [ ] 过泛候选率 <= 20%。

## 18.3 用户价值

- [ ] 内部测试中，至少 40% 样本出现明确 Aha Moment；
- [ ] 测试用户能复述“系统指出我缺什么”；
- [ ] 测试用户愿意接受至少一个候选概念；
- [ ] 测试用户愿意复制报告。

---

# 19. 未来增强方向

## 19.1 v0.2：Prompt 分层

将 void_detection 拆成：

```text
relation_modeling
→ void_hypothesis_generation
→ void_ranking
→ candidate_generation
→ explanation_generation
```

优点：

- 更可控；
- 更好评测；
- 更容易做消融实验。

## 19.2 v0.3：领域模板注入

不同场景注入不同检查清单：

- startup_product：用户、痛点、机制、留存、商业闭环；
- product_prd：用户路径、状态机、异常流、指标闭环；
- research_paper：理论桥接、边界条件、反例、论证链；
- learning_path：先修概念、层级路径、练习反馈。

## 19.3 v0.4：用户长期概念空间

Prompt 输入增加：

```text
用户历史接受过的概念
用户常见盲区类型
用户偏好的解释风格
用户长期项目上下文
```

## 19.4 v0.5：自评估与多模型 Judge

引入 AI Judge：

```text
生成模型输出
→ Judge 模型评分
→ 若低于阈值，自动重生成或具体化
```

Judge 维度：

- 是否绑定已有概念；
- 是否具体；
- 是否解释了不补后果；
- 是否过泛；
- 是否可能触发 Aha Moment。

---

# 20. 结论

Concept Void 的 AI 输出质量不取决于模型“聪明不聪明”，而取决于是否持续满足一个结构性标准：

> 每个推荐都必须从用户已有概念结构中长出来。

MVP 阶段最重要的 Prompt 是 `void_detection`。它必须避免普通建议，转而输出真正的结构性认知空洞：

```text
已有概念 A
↔ 缺失桥梁 / 缺失机制 / 缺失元概念
↔ 已有概念 B
```

最终产品价值要通过评测集验证：

```text
用户是否觉得：原来我缺的是这个。
```

只有当 AI 输出能稳定制造这个瞬间，Concept Void 的产品闭环才真正成立。

