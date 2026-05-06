# AI evals

这里保存 Concept Void MVP 的 AI 质量评测样例。

建议流程：

1. 用样例输入调用 `concept_extraction`。
2. 将抽取结果人工确认或模拟确认。
3. 调用 `void_detection`。
4. 校验 JSON Schema。
5. 人工给出 `usable`、`too_generic`、`not_grounded` 等标签。

最低上线目标：

- schema 通过率大于 95%
- `void_detection` 可用率大于 70%
- 每个样例至少出现 1 个明确、可行动的关键空洞

