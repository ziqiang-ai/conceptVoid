import type { Concept, ConceptVoid, Diagnosis, Project, Report } from "@/lib/types";

export const mockProject: Project = {
  id: "demo-project",
  title: "AI 教育产品 MVP",
  goal: "我想做一个 AI 教育产品，目标用户是成人学习者。",
  existingConceptsInput: "用户画像、课程内容、AI 助教、订阅制、社群运营、SEO 增长、MVP、技术栈",
  currentConfusion: "感觉方案不完整，不知道缺什么。",
  scenarioType: "product",
  status: "diagnosis_completed",
  projectSummary: "面向成人学习者的 AI 教育产品。",
  initialObservation: "当前输入覆盖了产品对象、内容和增长，但学习路径、效果反馈与留存闭环还不清晰。",
};

export const mockConcepts: Concept[] = [
  {
    id: "concept-1",
    name: "成人学习者",
    description: "产品面向的主要用户群体。",
    source: "user_explicit",
    status: "confirmed",
    layer: "object",
    confidence: 0.96,
  },
  {
    id: "concept-2",
    name: "课程内容",
    description: "产品提供的学习材料和课程单元。",
    source: "user_explicit",
    status: "confirmed",
    layer: "object",
    confidence: 0.91,
  },
  {
    id: "concept-3",
    name: "AI 助教",
    description: "为学习者提供问答、解释和辅助练习的智能角色。",
    source: "user_explicit",
    status: "confirmed",
    layer: "object",
    confidence: 0.9,
  },
  {
    id: "concept-4",
    name: "订阅制",
    description: "产品的持续付费方式。",
    source: "user_explicit",
    status: "confirmed",
    layer: "method",
    confidence: 0.86,
  },
  {
    id: "concept-5",
    name: "社群运营",
    description: "围绕学习者互动和陪伴的运营方式。",
    source: "user_explicit",
    status: "confirmed",
    layer: "method",
    confidence: 0.83,
  },
  {
    id: "concept-6",
    name: "SEO 增长",
    description: "通过搜索流量获取新用户的增长路径。",
    source: "user_explicit",
    status: "confirmed",
    layer: "method",
    confidence: 0.82,
  },
];

export const mockDiagnosis: Diagnosis = {
  overallDiagnosis:
    "你的方案已经覆盖用户、内容、AI 助教和增长渠道，但缺少把学习行为转化为持续进步的核心机制。",
  nextSteps: [
    "先定义一个学习单元中的目标、练习、反馈和下一步推荐。",
    "再判断社群和订阅制如何服务留存，而不是单独存在。",
  ],
};

export const mockVoids: ConceptVoid[] = [
  {
    id: "void-1",
    title: "课程内容与 AI 助教之间缺少学习效果反馈闭环",
    voidType: "mechanism",
    severity: 5,
    relatedConcepts: ["课程内容", "AI 助教", "成人学习者"],
    explanation:
      "当前概念说明了提供什么内容和谁来辅助，但没有说明系统如何判断学习是否有效，也没有说明反馈如何影响下一步学习。",
    consequenceIfMissing: "如果没有这个机制，AI 助教容易停留在问答工具层面，难以证明学习价值。",
    candidates: [
      {
        id: "candidate-1",
        name: "学习效果反馈闭环",
        description: "把学习目标、练习表现、反馈和下一步推荐连接起来的机制。",
        whyNeeded: "它能让 AI 助教从回答问题变成推动学习进步。",
        connectsTo: ["课程内容", "AI 助教", "成人学习者"],
        actionSuggestion: "先为一个课程单元设计前测、练习、反馈和推荐规则。",
        status: "suggested",
      },
    ],
  },
  {
    id: "void-2",
    title: "成人学习者与课程内容之间缺少学习路径设计",
    voidType: "bridge",
    severity: 4,
    relatedConcepts: ["成人学习者", "课程内容"],
    explanation:
      "目标用户和内容都存在，但缺少连接二者的路径设计：用户为什么从这个内容开始，如何逐步推进，什么情况下进入下一阶段。",
    consequenceIfMissing: "课程会像内容库，而不是可完成、可推进的学习产品。",
    candidates: [
      {
        id: "candidate-2",
        name: "学习路径设计",
        description: "按目标、基础水平和学习场景组织内容顺序的结构。",
        whyNeeded: "它把成人学习者的差异和课程内容连接起来。",
        connectsTo: ["成人学习者", "课程内容"],
        actionSuggestion: "选一个用户画像，写出从第 1 天到第 7 天的学习路径。",
        status: "suggested",
      },
    ],
  },
  {
    id: "void-3",
    title: "订阅制与社群运营之间缺少留存机制",
    voidType: "meta",
    severity: 4,
    relatedConcepts: ["订阅制", "社群运营", "AI 助教"],
    explanation:
      "订阅和社群都指向长期关系，但当前没有说明用户为什么每周回来，以及回来后获得什么新的学习推进。",
    consequenceIfMissing: "付费点可能依赖内容堆叠，续费理由不稳定。",
    candidates: [
      {
        id: "candidate-3",
        name: "留存机制",
        description: "让用户周期性回来并获得进展感的产品机制。",
        whyNeeded: "它能把订阅、社群和 AI 助教整合成持续使用理由。",
        connectsTo: ["订阅制", "社群运营", "AI 助教"],
        actionSuggestion: "定义一个每周学习复盘机制，观察用户是否愿意连续使用两周。",
        status: "suggested",
      },
    ],
  },
];

export const mockReport: Report = {
  id: "report-1",
  title: "AI 教育产品 MVP 概念空洞诊断报告",
  markdown: `# 概念空洞诊断报告

## 1. 项目目标

做一个面向成人学习者的 AI 教育产品。

## 2. 已识别概念

- 成人学习者
- 课程内容
- AI 助教
- 订阅制
- 社群运营
- SEO 增长

## 3. 总体判断

当前方案已经覆盖用户、内容、AI 辅助和增长渠道，但缺少把学习行为转化为持续进步的核心机制。

## 4. 关键空洞

### 4.1 学习效果反馈闭环缺失

课程内容与 AI 助教之间缺少学习效果反馈闭环。没有这个机制，AI 助教容易停留在问答工具层面。

### 4.2 学习路径设计缺失

成人学习者与课程内容之间缺少路径设计。课程会像内容库，而不是可完成、可推进的学习产品。

### 4.3 留存机制缺失

订阅制与社群运营之间缺少留存机制。用户为什么每周回来还没有被定义。

## 5. 推荐补全路径

1. 先为一个课程单元定义前测、练习、反馈和推荐规则。
2. 再为一个用户画像设计 7 天学习路径。
3. 最后验证每周复盘是否能支撑连续使用。
`,
};

