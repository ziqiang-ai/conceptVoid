import type { ConceptLayer, ConceptSource, DiagnosisStep, VoidType } from "@/lib/types";

export const STEPS: Array<{ id: DiagnosisStep; label: string }> = [
  { id: "input", label: "输入想法" },
  { id: "concepts", label: "确认概念" },
  { id: "results", label: "查看空洞" },
  { id: "report", label: "生成报告" },
];

export const CONCEPT_LAYER_LABELS: Record<ConceptLayer, string> = {
  object: "对象层",
  method: "方法层",
  meta: "元概念",
  meta_meta: "高阶策略",
  unknown: "未分类",
};

export const CONCEPT_SOURCE_LABELS: Record<ConceptSource, string> = {
  user_explicit: "用户给出",
  ai_extracted: "AI 抽取",
  user_added: "用户新增",
  candidate_accepted: "候选接受",
};

export const VOID_TYPE_LABELS: Record<VoidType, string> = {
  bridge: "桥接缺口",
  symmetry: "对称盲区",
  mechanism: "机制缺口",
  causal: "因果链缺口",
  meta: "元概念缺口",
  unknown: "未分类",
};

