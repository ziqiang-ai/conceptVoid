# Concept Void AI 质量计划 v0.1

## 1. 质量目标

MVP 最重要的质量目标是：输出必须让用户明确感到“系统指出了我当前结构里缺少什么”。

最低上线标准：

- 概念抽取输出稳定通过 schema 校验。
- 空洞检测输出不少于 3 个空洞，不多于 5 个空洞。
- 每个空洞必须绑定已有概念，不输出泛泛建议。
- 每个候选概念必须说明为什么需要、连接到哪些已有概念、下一步怎么验证。
- 内部测试样例中，至少 70% 的空洞被评为可用。

## 2. Prompt 类型

| Prompt | 文件 | 目标 |
|---|---|---|
| `concept_extraction` | `lib/ai/prompts/concept-extraction.md` | 抽取已有概念和初步观察 |
| `void_detection` | `lib/ai/prompts/void-detection.md` | 检测结构性认知空洞 |
| `report_generation` | `lib/ai/prompts/report-generation.md` | 生成 Markdown 报告 |

## 3. 输出校验

Schema 文件：

- `lib/ai/schemas/concept-extraction.schema.json`
- `lib/ai/schemas/void-detection.schema.json`

校验策略：

1. 模型输出必须是 JSON。
2. 先解析 JSON，再校验 schema。
3. schema 失败时记录 `ai_call_schema_error`。
4. 允许一次格式修复重试。
5. 内容过泛时允许一次具体化重试。

## 4. 人工评测维度

| 维度 | 通过标准 |
|---|---|
| 结构绑定 | 每个空洞至少引用 2 个已有概念，或解释为什么只绑定 1 个 |
| 非泛化 | 不输出“加强运营”“提升体验”这类普通建议 |
| 可解释 | 用户能理解为什么这是空洞 |
| 可行动 | 候选概念有明确下一步 |
| 边界感 | 不编造用户未提供的事实，推断需标记为“可能” |

## 5. 失败模式

| 失败模式 | 修复策略 |
|---|---|
| 输出普通建议 | 强化“必须表述为缺少什么”的系统约束 |
| 空洞不绑定概念 | 要求输出 `related_concepts`，并在后处理校验 |
| 候选概念太抽象 | 要求 `action_suggestion` 必须包含验证动作 |
| 输出格式不稳定 | 使用 JSON schema + 修复重试 |
| 编造事实 | Prompt 中要求仅基于输入推断，并标记不确定性 |

## 6. 初始评测集

评测样例位于：

```text
tests/evals/cases/concept-void-core-cases.json
```

每次修改 `void_detection` prompt 后，至少跑 10 个样例，并记录：

- schema 通过率
- PM 可用率
- 明确 Aha Moment 数量
- 候选概念接受意愿

