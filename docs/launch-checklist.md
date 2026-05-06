# Concept Void MVP 上线检查清单

## 1. 产品闭环

- [ ] 首页可进入新建诊断。
- [ ] 输入页可创建 Project。
- [ ] AI 概念抽取可返回 5-15 个概念。
- [ ] 用户可新增、编辑、删除概念。
- [ ] 用户确认概念后可触发空洞检测。
- [ ] 结果页可展示总体判断、空洞和候选概念。
- [ ] 用户可对空洞反馈“有帮助 / 没说中”。
- [ ] 用户可接受或忽略候选概念。
- [ ] 用户可生成 Markdown 报告。
- [ ] 用户可复制报告。

## 2. 数据库

- [ ] Prisma migration 可执行。
- [ ] `sessions` 可写入。
- [ ] `projects` 可写入和读取。
- [ ] `concepts` 支持批量保存。
- [ ] `voids` 与 `candidates` 可保存。
- [ ] Candidate accept 后可创建 Concept。
- [ ] `reports` 可保存。
- [ ] `feedback` 可保存。
- [ ] `event_logs` 可保存。
- [ ] `ai_call_logs` 可保存。

## 3. API

- [ ] 所有 P0 API 返回统一成功格式。
- [ ] 所有 P0 API 返回统一错误格式。
- [ ] 每个请求都有 `request_id`。
- [ ] AI 超时可返回可理解错误。
- [ ] AI JSON 格式错误可重试或修复。
- [ ] API 不向前端返回密钥、完整 prompt 或敏感日志。

## 4. AI 质量

- [ ] `concept_extraction` schema 通过率大于 95%。
- [ ] `void_detection` schema 通过率大于 95%。
- [ ] 内部样例中至少 70% 输出被评为可用。
- [ ] 每个 Void 至少一个 Candidate。
- [ ] 空洞标题符合“缺少某机制 / 桥梁 / 元概念”的表达。
- [ ] 不输出泛泛建议。

## 5. 前端体验

- [ ] 五个 P0 页面可访问。
- [ ] Loading 状态清晰。
- [ ] 错误态可重试。
- [ ] 移动端主流程可用。
- [ ] 按钮不会重复提交。
- [ ] 报告复制成功后有反馈。

## 6. 埋点

- [ ] 页面浏览事件可写入。
- [ ] 核心行为事件可写入。
- [ ] AI 成功 / 失败事件可写入。
- [ ] Aha Rate 所需事件齐全。
- [ ] Candidate Accept Rate 所需事件齐全。
- [ ] Report Copy Rate 所需事件齐全。

## 7. 安全与隐私

- [ ] `.env.local` 不进入 git。
- [ ] 用户输入用于 AI 调用前有长度限制。
- [ ] 日志中避免存储明文 IP。
- [ ] AI call log 对 raw input 做摘要或脱敏策略。
- [ ] 错误响应不暴露堆栈。

