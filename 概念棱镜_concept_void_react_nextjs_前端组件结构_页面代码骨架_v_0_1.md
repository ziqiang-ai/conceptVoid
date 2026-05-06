# 概念棱镜 / Concept Void React + Next.js 前端组件结构与页面代码骨架 v0.1

## 0. 文档信息

**产品名称**：概念棱镜 / Concept Void  
**版本**：MVP v0.1  
**文档类型**：React / Next.js Frontend Component Architecture + Page Skeleton  
**目标读者**：前端工程师、全栈工程师、产品原型开发者  
**技术假设**：Next.js App Router + React + TypeScript + Tailwind CSS  
**目标**：提供可直接开 repo 的前端目录结构、类型定义、API client、页面骨架、核心组件骨架与 mock 数据，支撑 MVP 闭环：

```text
输入复杂想法
→ 概念抽取
→ 概念确认
→ 空洞检测
→ 结果展示
→ 候选概念接受 / 忽略
→ 报告生成 / 复制
```

---

# 1. 前端实现原则

## 1.1 App Router 优先

采用 Next.js App Router：

```text
app/
  layout.tsx
  page.tsx
  new/page.tsx
  projects/[id]/concepts/page.tsx
  projects/[id]/results/page.tsx
  projects/[id]/report/page.tsx
```

## 1.2 页面负责路由，Client Component 负责交互

建议分层：

```text
app/**/page.tsx
  只负责路由级页面入口、metadata、服务端读取 searchParams / params

features/**/**Client.tsx
  负责表单、状态、按钮、API 调用、loading、错误处理
```

## 1.3 MVP 先不引入复杂全局状态

MVP 可以用：

- URL project id；
- 页面级 `useState`；
- API 拉取数据；
- 少量自定义 hooks。

暂不强制引入 Redux。若需要轻量状态，可用 Zustand，但 v0.1 可以不必。

## 1.4 先报告，后图谱

前端第一优先级：

```text
空洞卡片 > 空洞详情 > 候选概念操作 > 报告 > 概念图
```

轻量概念图可作为 P1 组件预留。

---

# 2. 推荐目录结构

```text
concept-void-web/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── loading.tsx
│   ├── error.tsx
│   ├── not-found.tsx
│   ├── new/
│   │   └── page.tsx
│   └── projects/
│       └── [id]/
│           ├── concepts/
│           │   └── page.tsx
│           ├── results/
│           │   └── page.tsx
│           └── report/
│               └── page.tsx
│
├── components/
│   ├── layout/
│   │   ├── AppHeader.tsx
│   │   ├── PageShell.tsx
│   │   └── ProgressIndicator.tsx
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   ├── Textarea.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   ├── Toast.tsx
│   │   └── Skeleton.tsx
│   ├── states/
│   │   ├── LoadingPanel.tsx
│   │   ├── ErrorPanel.tsx
│   │   └── EmptyState.tsx
│   ├── concepts/
│   │   ├── ConceptCard.tsx
│   │   ├── ConceptEditor.tsx
│   │   └── ConceptList.tsx
│   ├── voids/
│   │   ├── VoidCard.tsx
│   │   ├── VoidDetailPanel.tsx
│   │   └── VoidTypeBadge.tsx
│   ├── candidates/
│   │   └── CandidateCard.tsx
│   └── reports/
│       └── ReportViewer.tsx
│
├── features/
│   ├── landing/
│   │   ├── LandingPage.tsx
│   │   ├── HeroSection.tsx
│   │   ├── ExampleComparison.tsx
│   │   └── UseCaseCards.tsx
│   ├── project/
│   │   └── NewProjectClient.tsx
│   ├── concepts/
│   │   └── ConceptConfirmClient.tsx
│   ├── results/
│   │   └── DiagnosisResultsClient.tsx
│   └── report/
│       └── ReportPageClient.tsx
│
├── lib/
│   ├── api.ts
│   ├── types.ts
│   ├── constants.ts
│   ├── mock-data.ts
│   ├── format.ts
│   ├── errors.ts
│   └── clipboard.ts
│
├── hooks/
│   ├── useAsyncAction.ts
│   ├── useProjectDiagnosis.ts
│   └── useToast.ts
│
├── public/
│   └── logo.svg
│
├── package.json
├── next.config.ts
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

---

# 3. package.json 骨架

```json
{
  "name": "concept-void-web",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "@types/node": "latest",
    "@types/react": "latest",
    "@types/react-dom": "latest",
    "next": "latest",
    "react": "latest",
    "react-dom": "latest",
    "react-markdown": "latest",
    "typescript": "latest"
  },
  "devDependencies": {
    "autoprefixer": "latest",
    "eslint": "latest",
    "eslint-config-next": "latest",
    "postcss": "latest",
    "tailwindcss": "latest"
  }
}
```

> 如果使用 shadcn/ui，可以后续替换 `components/ui/*`。MVP 骨架中先用自定义轻量 UI 组件，减少依赖。

---

# 4. TypeScript 类型定义

## `lib/types.ts`

```ts
export type ScenarioType =
  | 'startup_product'
  | 'product_prd'
  | 'research_paper'
  | 'learning_path'
  | 'strategy_analysis'
  | 'general';

export type ProjectStatus =
  | 'draft'
  | 'concepts_extracted'
  | 'concepts_confirmed'
  | 'diagnosis_completed'
  | 'report_generated'
  | 'archived';

export type ConceptSource =
  | 'user_explicit'
  | 'ai_extracted'
  | 'ai_recommended'
  | 'manual_added';

export type ConceptStatus =
  | 'draft'
  | 'confirmed'
  | 'accepted'
  | 'ignored'
  | 'archived';

export type ConceptLayer =
  | 'object'
  | 'method'
  | 'meta'
  | 'meta_meta'
  | 'unknown';

export type VoidType =
  | 'bridge'
  | 'symmetry'
  | 'mechanism'
  | 'causal'
  | 'meta'
  | 'unknown';

export type CandidateStatus =
  | 'suggested'
  | 'accepted'
  | 'rejected'
  | 'saved'
  | 'replaced';

export interface Project {
  id: string;
  title?: string | null;
  goal: string;
  raw_input?: string;
  existing_concepts_input?: string | null;
  current_confusion?: string | null;
  scenario_type: ScenarioType;
  status: ProjectStatus;
  overall_diagnosis?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface Concept {
  id: string;
  project_id?: string;
  name: string;
  description?: string | null;
  source: ConceptSource;
  status: ConceptStatus;
  layer: ConceptLayer;
  confidence?: number | null;
  source_quote?: string | null;
}

export interface Candidate {
  id: string;
  project_id?: string;
  void_id?: string;
  concept_id?: string | null;
  name: string;
  description?: string | null;
  why_needed?: string | null;
  connects_to: string[];
  action_suggestion?: string | null;
  status: CandidateStatus;
}

export interface VoidItem {
  id: string;
  project_id?: string;
  title: string;
  void_type: VoidType;
  severity: 1 | 2 | 3 | 4 | 5;
  related_concepts: string[];
  explanation: string;
  consequence_if_missing?: string | null;
  status: 'open' | 'resolved' | 'ignored' | 'archived';
  helpful_count?: number;
  not_helpful_count?: number;
  candidates: Candidate[];
}

export interface DiagnosisPayload {
  project: Project;
  concepts: Concept[];
  voids: VoidItem[];
  relations?: unknown[];
  latest_report?: Report | null;
}

export interface Report {
  id: string;
  project_id: string;
  title?: string | null;
  summary?: string | null;
  markdown_content: string;
  version: number;
  created_at?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: Record<string, unknown>;
  };
  request_id?: string;
}
```

---

# 5. 常量与文案映射

## `lib/constants.ts`

```ts
import type { ConceptLayer, ScenarioType, VoidType } from './types';

export const SCENARIO_OPTIONS: Array<{
  value: ScenarioType;
  label: string;
  description: string;
}> = [
  {
    value: 'startup_product',
    label: '创业产品',
    description: '检查产品想法、MVP、留存、商业闭环',
  },
  {
    value: 'product_prd',
    label: '产品方案',
    description: '检查用户路径、功能机制、指标闭环',
  },
  {
    value: 'research_paper',
    label: '论文 / 白皮书',
    description: '检查理论桥接、论证链、元概念',
  },
  {
    value: 'learning_path',
    label: '学习路径',
    description: '检查先修概念、学习顺序、反馈路径',
  },
  {
    value: 'strategy_analysis',
    label: '战略分析',
    description: '检查关键变量、因果链、反事实',
  },
  {
    value: 'general',
    label: '通用',
    description: '我还不确定属于哪类问题',
  },
];

export const VOID_TYPE_LABEL: Record<VoidType, string> = {
  bridge: '桥接缺口',
  symmetry: '对称盲区',
  mechanism: '机制缺口',
  causal: '因果链缺口',
  meta: '元概念缺口',
  unknown: '未分类缺口',
};

export const VOID_TYPE_HELP: Record<VoidType, string> = {
  bridge: '两个已有概念之间缺少一个桥接概念。',
  symmetry: '你考虑了一侧，但缺少对称的另一侧。',
  mechanism: '有目标和结果，但缺少中间机制。',
  causal: '有因果判断，但缺少中间因果链。',
  meta: '缺少一个能统摄多个概念的高阶概念。',
  unknown: '系统尚未对这个缺口分类。',
};

export const CONCEPT_LAYER_LABEL: Record<ConceptLayer, string> = {
  object: '对象层',
  method: '方法层',
  meta: '元概念',
  meta_meta: '高阶策略',
  unknown: '未分类',
};

export const MIN_GOAL_LENGTH = 20;
export const MIN_CONCEPT_COUNT = 3;
```

---

# 6. API Client 骨架

## `lib/api.ts`

```ts
import type {
  ApiResponse,
  Candidate,
  Concept,
  DiagnosisPayload,
  Project,
  Report,
  ScenarioType,
} from './types';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || '/api/v1';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
  });

  const json = (await res.json()) as ApiResponse<T>;

  if (!res.ok || !json.success || !json.data) {
    throw new Error(json.error?.message || '请求失败，请稍后重试。');
  }

  return json.data;
}

export interface CreateProjectInput {
  title?: string;
  goal: string;
  raw_input: string;
  existing_concepts_input?: string;
  current_confusion?: string;
  scenario_type: ScenarioType;
}

export async function createProject(input: CreateProjectInput) {
  return request<{ project: Project }>('/projects', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export async function extractConcepts(projectId: string) {
  return request<{
    project_id: string;
    project_summary: string;
    initial_observation: string;
    concepts: Concept[];
  }>(`/projects/${projectId}/extract-concepts`, {
    method: 'POST',
    body: JSON.stringify({ force: false }),
  });
}

export async function getConcepts(projectId: string) {
  return request<{ concepts: Concept[] }>(`/projects/${projectId}/concepts`);
}

export async function updateConcepts(projectId: string, concepts: Concept[], deletedConceptIds: string[] = []) {
  return request<{ project_id: string; concepts: Concept[] }>(`/projects/${projectId}/concepts`, {
    method: 'PUT',
    body: JSON.stringify({ concepts, deleted_concept_ids: deletedConceptIds }),
  });
}

export async function detectVoids(projectId: string) {
  return request<DiagnosisPayload>(`/projects/${projectId}/detect-voids`, {
    method: 'POST',
    body: JSON.stringify({ force: false, options: { max_voids: 5, include_relations: true } }),
  });
}

export async function getDiagnosis(projectId: string) {
  return request<DiagnosisPayload>(`/projects/${projectId}/diagnosis`);
}

export async function actOnCandidate(candidateId: string, action: 'accept' | 'reject' | 'save' | 'replace_request') {
  return request<{ candidate: Candidate; concept?: Concept }>(`/candidates/${candidateId}/action`, {
    method: 'POST',
    body: JSON.stringify({ action }),
  });
}

export async function submitFeedback(input: {
  project_id: string;
  target_type: 'void' | 'candidate' | 'report' | 'project' | 'concept' | 'relation';
  target_id: string;
  value: 'helpful' | 'not_helpful' | 'accepted' | 'rejected' | 'too_generic' | 'confusing' | 'other';
  comment?: string;
}) {
  return request<{ feedback: { id: string } }>('/feedback', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export async function generateReport(projectId: string) {
  return request<{ report: Report }>(`/projects/${projectId}/generate-report`, {
    method: 'POST',
    body: JSON.stringify({ format: 'markdown', force: false }),
  });
}

export async function getLatestReport(projectId: string) {
  return request<{ report: Report }>(`/projects/${projectId}/report/latest`);
}

export async function trackEvent(input: {
  project_id?: string;
  event_name: string;
  event_props?: Record<string, unknown>;
  page_url?: string;
}) {
  try {
    await request<{ event_id: string }>('/events', {
      method: 'POST',
      body: JSON.stringify(input),
    });
  } catch {
    // 埋点失败不能影响主流程
  }
}
```

---

# 7. Mock 数据

## `lib/mock-data.ts`

```ts
import type { DiagnosisPayload } from './types';

export const mockDiagnosis: DiagnosisPayload = {
  project: {
    id: 'mock_project_1',
    title: 'AI 教育产品方案',
    goal: '我想做一个面向成人学习者的 AI 教育产品。',
    scenario_type: 'startup_product',
    status: 'diagnosis_completed',
    overall_diagnosis:
      '你的方案已经覆盖用户、内容、AI 功能、订阅制和增长渠道，但还缺少把它们连接成持续学习系统的关键机制。',
  },
  concepts: [
    {
      id: 'c1',
      name: '用户画像',
      description: '对目标用户需求、能力、动机和行为特征的刻画。',
      source: 'user_explicit',
      status: 'confirmed',
      layer: 'object',
    },
    {
      id: 'c2',
      name: '课程内容',
      description: '产品提供的学习材料、课程结构和知识内容。',
      source: 'user_explicit',
      status: 'confirmed',
      layer: 'object',
    },
    {
      id: 'c3',
      name: 'AI 助教',
      description: '通过 AI 提供答疑、陪伴和个性化辅助的功能角色。',
      source: 'user_explicit',
      status: 'confirmed',
      layer: 'method',
    },
  ],
  voids: [
    {
      id: 'v1',
      title: '用户画像与课程内容之间缺少学习路径设计',
      void_type: 'bridge',
      severity: 5,
      related_concepts: ['用户画像', '课程内容'],
      explanation:
        '你已经知道目标用户是谁，也知道要提供课程内容，但还没有说明不同用户如何从当前水平逐步走向学习目标。',
      consequence_if_missing:
        '课程容易变成内容堆叠，用户不知道从哪里开始，也难以形成持续学习体验。',
      status: 'open',
      candidates: [
        {
          id: 'cand1',
          name: '学习路径设计',
          description: '根据用户水平、目标和反馈，为不同用户设计阶段化学习路线的机制。',
          why_needed: '它把用户画像和课程内容连接起来，让内容变成可执行的学习过程。',
          connects_to: ['用户画像', '课程内容'],
          action_suggestion: '先将成人学习者分层，再为每一层定义阶段目标、课程顺序和反馈节点。',
          status: 'suggested',
        },
      ],
    },
  ],
  relations: [],
  latest_report: null,
};
```

---

# 8. 全局布局

## `app/layout.tsx`

```tsx
import type { Metadata } from 'next';
import './globals.css';
import { AppHeader } from '@/components/layout/AppHeader';

export const metadata: Metadata = {
  title: 'Concept Void / 概念棱镜',
  description: '复杂问题的认知空洞检测器。',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">
        <AppHeader />
        <main>{children}</main>
      </body>
    </html>
  );
}
```

## `app/globals.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  color-scheme: dark;
}

body {
  margin: 0;
}

* {
  box-sizing: border-box;
}
```

---

# 9. 基础 UI 组件

## `components/ui/Button.tsx`

```tsx
import type { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}

const variantClass = {
  primary: 'bg-indigo-500 text-white hover:bg-indigo-400',
  secondary: 'bg-slate-800 text-slate-100 hover:bg-slate-700 border border-slate-700',
  ghost: 'bg-transparent text-slate-300 hover:bg-slate-800',
  danger: 'bg-red-500 text-white hover:bg-red-400',
};

const sizeClass = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-base',
};

export function Button({
  variant = 'primary',
  size = 'md',
  loading,
  disabled,
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center rounded-xl font-medium transition disabled:cursor-not-allowed disabled:opacity-60 ${variantClass[variant]} ${sizeClass[size]} ${className}`}
      {...props}
    >
      {loading ? '处理中...' : children}
    </button>
  );
}
```

## `components/ui/Card.tsx`

```tsx
import type { HTMLAttributes } from 'react';

export function Card({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-2xl border border-slate-800 bg-slate-900/70 shadow-sm ${className}`}
      {...props}
    />
  );
}

export function CardHeader({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`border-b border-slate-800 p-5 ${className}`} {...props} />;
}

export function CardContent({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`p-5 ${className}`} {...props} />;
}
```

## `components/ui/Badge.tsx`

```tsx
import type { HTMLAttributes } from 'react';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: 'slate' | 'indigo' | 'amber' | 'emerald' | 'red';
}

const toneClass = {
  slate: 'bg-slate-800 text-slate-300 border-slate-700',
  indigo: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/30',
  amber: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
  emerald: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
  red: 'bg-red-500/10 text-red-300 border-red-500/30',
};

export function Badge({ tone = 'slate', className = '', ...props }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium ${toneClass[tone]} ${className}`}
      {...props}
    />
  );
}
```

## `components/ui/Input.tsx`

```tsx
import type { InputHTMLAttributes } from 'react';

export function Input({ className = '', ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none placeholder:text-slate-500 focus:border-indigo-400 ${className}`}
      {...props}
    />
  );
}
```

## `components/ui/Textarea.tsx`

```tsx
import type { TextareaHTMLAttributes } from 'react';

export function Textarea({ className = '', ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={`w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none placeholder:text-slate-500 focus:border-indigo-400 ${className}`}
      {...props}
    />
  );
}
```

---

# 10. Layout 组件

## `components/layout/AppHeader.tsx`

```tsx
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function AppHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold text-slate-100">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-500 text-white">V</span>
          <span>Concept Void</span>
          <span className="hidden text-slate-500 sm:inline">概念棱镜</span>
        </Link>

        <nav className="flex items-center gap-2">
          <Link href="/#example" className="hidden text-sm text-slate-400 hover:text-slate-100 sm:inline">
            示例
          </Link>
          <Link href="/new">
            <Button size="sm">开始诊断</Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
```

## `components/layout/PageShell.tsx`

```tsx
export function PageShell({
  children,
  narrow = false,
}: {
  children: React.ReactNode;
  narrow?: boolean;
}) {
  return (
    <div className={`mx-auto w-full px-4 py-8 ${narrow ? 'max-w-4xl' : 'max-w-7xl'}`}>
      {children}
    </div>
  );
}
```

## `components/layout/ProgressIndicator.tsx`

```tsx
const steps = ['输入想法', '确认概念', '查看空洞', '生成报告'];

export function ProgressIndicator({ current }: { current: 1 | 2 | 3 | 4 }) {
  return (
    <div className="mb-6 flex flex-wrap items-center gap-2 text-sm">
      {steps.map((step, index) => {
        const stepNumber = index + 1;
        const active = stepNumber === current;
        const done = stepNumber < current;

        return (
          <div key={step} className="flex items-center gap-2">
            <div
              className={`flex h-7 w-7 items-center justify-center rounded-full border text-xs ${
                active
                  ? 'border-indigo-400 bg-indigo-500 text-white'
                  : done
                    ? 'border-emerald-500 bg-emerald-500/20 text-emerald-300'
                    : 'border-slate-700 text-slate-500'
              }`}
            >
              {stepNumber}
            </div>
            <span className={active ? 'text-slate-100' : 'text-slate-500'}>{step}</span>
            {stepNumber < steps.length && <span className="text-slate-700">→</span>}
          </div>
        );
      })}
    </div>
  );
}
```

---

# 11. 首页代码骨架

## `app/page.tsx`

```tsx
import { LandingPage } from '@/features/landing/LandingPage';

export default function HomePage() {
  return <LandingPage />;
}
```

## `features/landing/LandingPage.tsx`

```tsx
import { ExampleComparison } from './ExampleComparison';
import { HeroSection } from './HeroSection';
import { UseCaseCards } from './UseCaseCards';

export function LandingPage() {
  return (
    <div>
      <HeroSection />
      <ExampleComparison />
      <UseCaseCards />
      <section className="mx-auto max-w-5xl px-4 py-20">
        <div className="rounded-3xl border border-indigo-500/20 bg-indigo-500/10 p-8 text-center">
          <h2 className="text-2xl font-semibold">不是搜索，不是笔记，而是认知空洞检测。</h2>
          <p className="mt-3 text-slate-400">
            帮你看见复杂想法中还没有被命名的关键缺口。
          </p>
        </div>
      </section>
    </div>
  );
}
```

## `features/landing/HeroSection.tsx`

```tsx
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function HeroSection() {
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
      <div>
        <div className="mb-5 inline-flex rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-sm text-indigo-300">
          复杂问题的认知空洞检测器
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
          你的复杂想法，究竟缺了什么？
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">
          输入你的产品方案、论文框架或研究问题，Concept Void 帮你发现关键认知空洞、缺失概念和下一步补全路径。
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/new">
            <Button size="lg">开始空洞诊断</Button>
          </Link>
          <a href="#example">
            <Button size="lg" variant="secondary">查看示例</Button>
          </a>
        </div>
        <p className="mt-4 text-sm text-slate-500">不用先整理好结构。把你的想法直接粘进来就可以。</p>
      </div>

      <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-2xl">
        <div className="text-sm text-slate-500">示例输出</div>
        <div className="mt-4 space-y-3">
          {[
            '用户画像 ↔ 课程内容之间缺少「学习路径设计」',
            'AI 助教 ↔ 课程迭代之间缺少「学习效果反馈闭环」',
            '订阅制 ↔ 社群运营之间缺少「留存机制」',
          ].map((item) => (
            <div key={item} className="rounded-2xl border border-amber-500/20 bg-amber-500/10 p-4 text-amber-100">
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

## `features/landing/ExampleComparison.tsx`

```tsx
export function ExampleComparison() {
  return (
    <section id="example" className="mx-auto max-w-7xl px-4 py-16">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6">
          <h2 className="text-lg font-semibold">用户输入</h2>
          <p className="mt-4 leading-7 text-slate-400">
            我想做一个 AI 教育产品，目标用户是成人学习者。已有概念：用户画像、课程内容、AI 助教、订阅制、社群运营、SEO 增长。但我感觉方案不完整，不知道缺什么。
          </p>
        </div>
        <div className="rounded-3xl border border-indigo-500/20 bg-indigo-500/10 p-6">
          <h2 className="text-lg font-semibold">系统诊断</h2>
          <ul className="mt-4 space-y-3 text-slate-300">
            <li>1. 缺少学习路径设计</li>
            <li>2. 缺少学习效果反馈闭环</li>
            <li>3. 缺少订阅制下的留存机制</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
```

## `features/landing/UseCaseCards.tsx`

```tsx
const cases = [
  ['创业产品', '找出产品 idea 中缺失的关键机制。'],
  ['产品方案', '发现功能列表背后的流程断点。'],
  ['论文框架', '补全理论桥梁和元概念。'],
  ['学习路径', '找到入门前缺少的关键台阶。'],
];

export function UseCaseCards() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <h2 className="text-2xl font-semibold">适合这些复杂问题</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cases.map(([title, desc]) => (
          <div key={title} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <h3 className="font-medium text-white">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
```

---

# 12. 新建诊断输入页代码骨架

## `app/new/page.tsx`

```tsx
import { NewProjectClient } from '@/features/project/NewProjectClient';

export default function NewProjectPage() {
  return <NewProjectClient />;
}
```

## `features/project/NewProjectClient.tsx`

```tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { PageShell } from '@/components/layout/PageShell';
import { ProgressIndicator } from '@/components/layout/ProgressIndicator';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { SCENARIO_OPTIONS, MIN_GOAL_LENGTH } from '@/lib/constants';
import { createProject, extractConcepts, trackEvent } from '@/lib/api';
import type { ScenarioType } from '@/lib/types';

const example = {
  title: 'AI 教育产品方案',
  goal: '我想做一个面向成人学习者的 AI 教育产品，帮助用户持续学习并获得个性化反馈。',
  concepts: '用户画像、课程内容、AI 助教、订阅制、社群运营、SEO 增长、MVP、技术栈',
  confusion: '我感觉功能都有一些，但方案不完整，不知道缺少哪个关键机制。',
};

export function NewProjectClient() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [goal, setGoal] = useState('');
  const [concepts, setConcepts] = useState('');
  const [confusion, setConfusion] = useState('');
  const [scenario, setScenario] = useState<ScenarioType>('startup_product');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canSubmit = goal.trim().length >= MIN_GOAL_LENGTH;

  async function handleSubmit() {
    setError(null);

    if (!canSubmit) {
      setError('信息有点少，建议至少描述你的目标、用户或当前困惑。');
      return;
    }

    setLoading(true);

    try {
      await trackEvent({ event_name: 'input_submit', event_props: { scenario_type: scenario } });

      const created = await createProject({
        title,
        goal,
        raw_input: [goal, concepts, confusion].filter(Boolean).join('\n'),
        existing_concepts_input: concepts,
        current_confusion: confusion,
        scenario_type: scenario,
      });

      const projectId = created.project.id;
      await extractConcepts(projectId);
      router.push(`/projects/${projectId}/concepts`);
    } catch (err) {
      setError(err instanceof Error ? err.message : '生成概念空间失败，请重试。');
    } finally {
      setLoading(false);
    }
  }

  function fillExample() {
    setTitle(example.title);
    setGoal(example.goal);
    setConcepts(example.concepts);
    setConfusion(example.confusion);
    setScenario('startup_product');
  }

  return (
    <PageShell narrow>
      <ProgressIndicator current={1} />

      <div className="mb-8">
        <h1 className="text-3xl font-semibold">先把你的复杂想法放进来</h1>
        <p className="mt-2 text-slate-400">不用整理成正式文档。你可以像和朋友描述一样写。</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-5 rounded-3xl border border-slate-800 bg-slate-900/60 p-6">
          <label className="block">
            <span className="text-sm text-slate-300">项目名称，可选</span>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="例如：AI 教育产品方案" className="mt-2" />
          </label>

          <label className="block">
            <span className="text-sm text-slate-300">你想做什么？</span>
            <Textarea
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              rows={5}
              placeholder="例如：我想做一个面向成人学习者的 AI 教育产品，帮助他们持续学习并获得反馈。"
              className="mt-2"
            />
          </label>

          <label className="block">
            <span className="text-sm text-slate-300">你已经想到哪些概念？可选</span>
            <Textarea
              value={concepts}
              onChange={(e) => setConcepts(e.target.value)}
              rows={3}
              placeholder="例如：用户画像、课程内容、AI 助教、订阅制、社群运营"
              className="mt-2"
            />
          </label>

          <label className="block">
            <span className="text-sm text-slate-300">你现在最困惑的地方是什么？可选</span>
            <Textarea
              value={confusion}
              onChange={(e) => setConfusion(e.target.value)}
              rows={3}
              placeholder="例如：感觉方案不完整，但不知道缺少哪个关键机制。"
              className="mt-2"
            />
          </label>

          <label className="block">
            <span className="text-sm text-slate-300">诊断类型</span>
            <select
              value={scenario}
              onChange={(e) => setScenario(e.target.value as ScenarioType)}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none focus:border-indigo-400"
            >
              {SCENARIO_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          {error && <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200">{error}</p>}

          <div className="flex flex-wrap gap-3">
            <Button onClick={handleSubmit} loading={loading} disabled={loading}>
              生成概念空间
            </Button>
            <Button variant="secondary" onClick={fillExample} disabled={loading}>
              填充示例
            </Button>
          </div>
        </div>

        <aside className="rounded-3xl border border-slate-800 bg-slate-900/50 p-6 text-sm text-slate-400">
          <h2 className="font-medium text-slate-100">怎么写更容易诊断？</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5">
            <li>写清楚你想做什么。</li>
            <li>列出你已经想到的概念。</li>
            <li>描述你现在卡在哪里。</li>
          </ol>
          <p className="mt-5 rounded-2xl bg-slate-950 p-4">
            例：我知道 A 和 B，但总觉得它们之间缺一个机制。
          </p>
        </aside>
      </div>
    </PageShell>
  );
}
```

---

# 13. 概念确认页代码骨架

## `app/projects/[id]/concepts/page.tsx`

```tsx
import { ConceptConfirmClient } from '@/features/concepts/ConceptConfirmClient';

export default async function ConceptsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ConceptConfirmClient projectId={id} />;
}
```

## `components/concepts/ConceptCard.tsx`

```tsx
'use client';

import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { CONCEPT_LAYER_LABEL } from '@/lib/constants';
import type { Concept } from '@/lib/types';

interface ConceptCardProps {
  concept: Concept;
  onEdit?: (concept: Concept) => void;
  onDelete?: (id: string) => void;
}

export function ConceptCard({ concept, onEdit, onDelete }: ConceptCardProps) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950/50 p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-medium text-white">{concept.name}</h3>
            <Badge tone="indigo">{CONCEPT_LAYER_LABEL[concept.layer]}</Badge>
            <Badge tone="slate">{concept.source === 'user_explicit' ? '你提到的' : 'AI 抽取'}</Badge>
          </div>
          {concept.description && <p className="mt-2 text-sm leading-6 text-slate-400">{concept.description}</p>}
        </div>
        <div className="flex shrink-0 gap-2">
          {onEdit && <Button size="sm" variant="ghost" onClick={() => onEdit(concept)}>编辑</Button>}
          {onDelete && <Button size="sm" variant="ghost" onClick={() => onDelete(concept.id)}>删除</Button>}
        </div>
      </div>
    </div>
  );
}
```

## `features/concepts/ConceptConfirmClient.tsx`

```tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { PageShell } from '@/components/layout/PageShell';
import { ProgressIndicator } from '@/components/layout/ProgressIndicator';
import { Button } from '@/components/ui/Button';
import { ConceptCard } from '@/components/concepts/ConceptCard';
import { LoadingPanel } from '@/components/states/LoadingPanel';
import { ErrorPanel } from '@/components/states/ErrorPanel';
import { detectVoids, getConcepts, updateConcepts } from '@/lib/api';
import { MIN_CONCEPT_COUNT } from '@/lib/constants';
import type { Concept } from '@/lib/types';

export function ConceptConfirmClient({ projectId }: { projectId: string }) {
  const router = useRouter();
  const [concepts, setConcepts] = useState<Concept[]>([]);
  const [loading, setLoading] = useState(true);
  const [detecting, setDetecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    getConcepts(projectId)
      .then((data) => {
        if (mounted) setConcepts(data.concepts);
      })
      .catch((err) => {
        if (mounted) setError(err instanceof Error ? err.message : '加载概念失败。');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [projectId]);

  function handleDelete(id: string) {
    setConcepts((prev) => prev.filter((concept) => concept.id !== id));
  }

  function handleEdit(updated: Concept) {
    const name = window.prompt('修改概念名称', updated.name);
    if (!name) return;
    setConcepts((prev) => prev.map((item) => (item.id === updated.id ? { ...item, name } : item)));
  }

  function handleAddConcept() {
    const name = window.prompt('新增概念名称');
    if (!name) return;

    setConcepts((prev) => [
      ...prev,
      {
        id: `local_${Date.now()}`,
        name,
        description: '',
        source: 'manual_added',
        status: 'confirmed',
        layer: 'unknown',
      },
    ]);
  }

  async function handleDetect() {
    if (concepts.length < MIN_CONCEPT_COUNT) {
      setError('至少需要 3 个概念才能进行结构诊断。');
      return;
    }

    setError(null);
    setDetecting(true);

    try {
      const confirmed = concepts.map((concept) => ({ ...concept, status: 'confirmed' as const }));
      await updateConcepts(projectId, confirmed);
      await detectVoids(projectId);
      router.push(`/projects/${projectId}/results`);
    } catch (err) {
      setError(err instanceof Error ? err.message : '空洞检测失败，请重试。');
    } finally {
      setDetecting(false);
    }
  }

  if (loading) {
    return <LoadingPanel title="正在加载概念..." description="我们正在读取 AI 抽取的概念。" />;
  }

  return (
    <PageShell>
      <ProgressIndicator current={2} />

      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-semibold">确认你的已有概念</h1>
          <p className="mt-2 text-slate-400">AI 已经抽取了一组概念。你可以编辑、删除或补充。</p>
        </div>
        <Button variant="secondary" onClick={handleAddConcept}>新增概念</Button>
      </div>

      {error && <ErrorPanel message={error} className="mb-6" />}

      <div className="grid gap-4 md:grid-cols-2">
        {concepts.map((concept) => (
          <ConceptCard key={concept.id} concept={concept} onEdit={handleEdit} onDelete={handleDelete} />
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Button onClick={handleDetect} loading={detecting} disabled={detecting || concepts.length < MIN_CONCEPT_COUNT}>
          检测认知空洞
        </Button>
        <p className="text-sm text-slate-500">当前 {concepts.length} 个概念，至少需要 {MIN_CONCEPT_COUNT} 个。</p>
      </div>
    </PageShell>
  );
}
```

---

# 14. 诊断结果页代码骨架

## `app/projects/[id]/results/page.tsx`

```tsx
import { DiagnosisResultsClient } from '@/features/results/DiagnosisResultsClient';

export default async function ResultsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <DiagnosisResultsClient projectId={id} />;
}
```

## `components/voids/VoidTypeBadge.tsx`

```tsx
import { Badge } from '@/components/ui/Badge';
import { VOID_TYPE_LABEL } from '@/lib/constants';
import type { VoidType } from '@/lib/types';

export function VoidTypeBadge({ type }: { type: VoidType }) {
  const tone = type === 'meta' ? 'indigo' : type === 'mechanism' ? 'amber' : 'slate';
  return <Badge tone={tone}>{VOID_TYPE_LABEL[type]}</Badge>;
}
```

## `components/voids/VoidCard.tsx`

```tsx
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { VoidTypeBadge } from './VoidTypeBadge';
import type { VoidItem } from '@/lib/types';

interface VoidCardProps {
  item: VoidItem;
  selected?: boolean;
  onSelect: () => void;
  onHelpful?: () => void;
  onNotHelpful?: () => void;
}

export function VoidCard({ item, selected, onSelect, onHelpful, onNotHelpful }: VoidCardProps) {
  return (
    <div
      className={`rounded-2xl border p-5 transition ${
        selected ? 'border-indigo-400 bg-indigo-500/10' : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
      }`}
    >
      <button className="block w-full text-left" onClick={onSelect}>
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <VoidTypeBadge type={item.void_type} />
          <Badge tone="amber">重要性 {item.severity}/5</Badge>
        </div>
        <h3 className="text-lg font-semibold text-white">{item.title}</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {item.related_concepts.map((concept) => (
            <Badge key={concept}>{concept}</Badge>
          ))}
        </div>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-400">{item.explanation}</p>
      </button>

      <div className="mt-4 flex flex-wrap gap-2">
        <Button size="sm" variant="secondary" onClick={onSelect}>查看详情</Button>
        <Button size="sm" variant="ghost" onClick={onHelpful}>有帮助</Button>
        <Button size="sm" variant="ghost" onClick={onNotHelpful}>没说中</Button>
      </div>
    </div>
  );
}
```

## `components/candidates/CandidateCard.tsx`

```tsx
'use client';

import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import type { Candidate } from '@/lib/types';

interface CandidateCardProps {
  candidate: Candidate;
  onAccept: () => void;
  onReject: () => void;
  loading?: boolean;
}

export function CandidateCard({ candidate, onAccept, onReject, loading }: CandidateCardProps) {
  const accepted = candidate.status === 'accepted';
  const rejected = candidate.status === 'rejected';

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h4 className="font-medium text-white">{candidate.name}</h4>
          {candidate.description && <p className="mt-2 text-sm leading-6 text-slate-400">{candidate.description}</p>}
        </div>
        {accepted && <Badge tone="emerald">已加入</Badge>}
        {rejected && <Badge tone="slate">已忽略</Badge>}
      </div>

      {candidate.why_needed && (
        <div className="mt-4 rounded-xl bg-slate-900 p-3 text-sm text-slate-300">
          <span className="text-slate-500">为什么需要它：</span>
          {candidate.why_needed}
        </div>
      )}

      {candidate.connects_to.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {candidate.connects_to.map((name) => (
            <Badge key={name} tone="indigo">{name}</Badge>
          ))}
        </div>
      )}

      {candidate.action_suggestion && (
        <p className="mt-3 text-sm leading-6 text-slate-400">下一步：{candidate.action_suggestion}</p>
      )}

      {!accepted && !rejected && (
        <div className="mt-4 flex gap-2">
          <Button size="sm" onClick={onAccept} loading={loading}>接受这个概念</Button>
          <Button size="sm" variant="ghost" onClick={onReject} disabled={loading}>忽略</Button>
        </div>
      )}
    </div>
  );
}
```

## `components/voids/VoidDetailPanel.tsx`

```tsx
'use client';

import { CandidateCard } from '@/components/candidates/CandidateCard';
import { Badge } from '@/components/ui/Badge';
import { VoidTypeBadge } from './VoidTypeBadge';
import type { Candidate, VoidItem } from '@/lib/types';

interface VoidDetailPanelProps {
  item?: VoidItem;
  onAcceptCandidate: (candidate: Candidate) => void;
  onRejectCandidate: (candidate: Candidate) => void;
  candidateLoadingId?: string | null;
}

export function VoidDetailPanel({
  item,
  onAcceptCandidate,
  onRejectCandidate,
  candidateLoadingId,
}: VoidDetailPanelProps) {
  if (!item) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-slate-400">
        选择左侧一个空洞，查看详细解释。
      </div>
    );
  }

  return (
    <aside className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
      <div className="flex flex-wrap items-center gap-2">
        <VoidTypeBadge type={item.void_type} />
        <Badge tone="amber">重要性 {item.severity}/5</Badge>
      </div>

      <h2 className="mt-4 text-xl font-semibold text-white">{item.title}</h2>

      <section className="mt-6">
        <h3 className="text-sm font-medium text-slate-200">为什么这是空洞？</h3>
        <p className="mt-2 text-sm leading-6 text-slate-400">{item.explanation}</p>
      </section>

      <section className="mt-6">
        <h3 className="text-sm font-medium text-slate-200">相关已有概念</h3>
        <div className="mt-2 flex flex-wrap gap-2">
          {item.related_concepts.map((concept) => (
            <Badge key={concept}>{concept}</Badge>
          ))}
        </div>
      </section>

      {item.consequence_if_missing && (
        <section className="mt-6 rounded-2xl border border-red-500/20 bg-red-500/10 p-4">
          <h3 className="text-sm font-medium text-red-200">不补会怎样？</h3>
          <p className="mt-2 text-sm leading-6 text-red-100/80">{item.consequence_if_missing}</p>
        </section>
      )}

      <section className="mt-6">
        <h3 className="mb-3 text-sm font-medium text-slate-200">推荐补全概念</h3>
        <div className="space-y-3">
          {item.candidates.map((candidate) => (
            <CandidateCard
              key={candidate.id}
              candidate={candidate}
              loading={candidateLoadingId === candidate.id}
              onAccept={() => onAcceptCandidate(candidate)}
              onReject={() => onRejectCandidate(candidate)}
            />
          ))}
        </div>
      </section>
    </aside>
  );
}
```

## `features/results/DiagnosisResultsClient.tsx`

```tsx
'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { PageShell } from '@/components/layout/PageShell';
import { ProgressIndicator } from '@/components/layout/ProgressIndicator';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { VoidCard } from '@/components/voids/VoidCard';
import { VoidDetailPanel } from '@/components/voids/VoidDetailPanel';
import { LoadingPanel } from '@/components/states/LoadingPanel';
import { ErrorPanel } from '@/components/states/ErrorPanel';
import { actOnCandidate, generateReport, getDiagnosis, submitFeedback } from '@/lib/api';
import type { Candidate, DiagnosisPayload } from '@/lib/types';

export function DiagnosisResultsClient({ projectId }: { projectId: string }) {
  const router = useRouter();
  const [data, setData] = useState<DiagnosisPayload | null>(null);
  const [selectedVoidId, setSelectedVoidId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [generatingReport, setGeneratingReport] = useState(false);
  const [candidateLoadingId, setCandidateLoadingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    getDiagnosis(projectId)
      .then((payload) => {
        if (!mounted) return;
        setData(payload);
        setSelectedVoidId(payload.voids[0]?.id ?? null);
      })
      .catch((err) => {
        if (mounted) setError(err instanceof Error ? err.message : '加载诊断结果失败。');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [projectId]);

  const selectedVoid = useMemo(
    () => data?.voids.find((item) => item.id === selectedVoidId),
    [data, selectedVoidId],
  );

  async function handleFeedback(voidId: string, helpful: boolean) {
    await submitFeedback({
      project_id: projectId,
      target_type: 'void',
      target_id: voidId,
      value: helpful ? 'helpful' : 'not_helpful',
    });
  }

  async function handleCandidateAction(candidate: Candidate, action: 'accept' | 'reject') {
    setCandidateLoadingId(candidate.id);
    try {
      await actOnCandidate(candidate.id, action);
      const refreshed = await getDiagnosis(projectId);
      setData(refreshed);
    } catch (err) {
      setError(err instanceof Error ? err.message : '候选概念操作失败。');
    } finally {
      setCandidateLoadingId(null);
    }
  }

  async function handleGenerateReport() {
    setGeneratingReport(true);
    try {
      await generateReport(projectId);
      router.push(`/projects/${projectId}/report`);
    } catch (err) {
      setError(err instanceof Error ? err.message : '报告生成失败。');
    } finally {
      setGeneratingReport(false);
    }
  }

  if (loading) {
    return <LoadingPanel title="正在加载诊断结果..." description="我们正在读取关键空洞与补全建议。" />;
  }

  if (error && !data) {
    return <ErrorPanel message={error} />;
  }

  if (!data) return null;

  return (
    <PageShell>
      <ProgressIndicator current={3} />

      <div className="mb-6 rounded-3xl border border-indigo-500/20 bg-indigo-500/10 p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
          <div>
            <Badge tone="indigo">总体判断</Badge>
            <h1 className="mt-3 text-2xl font-semibold text-white">{data.project.title || '概念空洞诊断结果'}</h1>
            <p className="mt-3 max-w-3xl leading-7 text-slate-300">{data.project.overall_diagnosis}</p>
          </div>
          <Button onClick={handleGenerateReport} loading={generatingReport}>
            生成诊断报告
          </Button>
        </div>
      </div>

      {error && <ErrorPanel message={error} className="mb-6" />}

      <div className="grid gap-6 lg:grid-cols-[260px_1fr_420px]">
        <aside className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
          <h2 className="font-medium text-white">已有概念</h2>
          <div className="mt-4 flex flex-wrap gap-2 lg:block lg:space-y-2">
            {data.concepts.map((concept) => (
              <Badge key={concept.id} tone={concept.status === 'accepted' ? 'emerald' : 'slate'} className="lg:flex lg:w-full">
                {concept.name}
              </Badge>
            ))}
          </div>
        </aside>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">关键空洞</h2>
            <span className="text-sm text-slate-500">{data.voids.length} 个</span>
          </div>
          {data.voids.map((item) => (
            <VoidCard
              key={item.id}
              item={item}
              selected={item.id === selectedVoidId}
              onSelect={() => setSelectedVoidId(item.id)}
              onHelpful={() => handleFeedback(item.id, true)}
              onNotHelpful={() => handleFeedback(item.id, false)}
            />
          ))}
        </section>

        <VoidDetailPanel
          item={selectedVoid}
          candidateLoadingId={candidateLoadingId}
          onAcceptCandidate={(candidate) => handleCandidateAction(candidate, 'accept')}
          onRejectCandidate={(candidate) => handleCandidateAction(candidate, 'reject')}
        />
      </div>
    </PageShell>
  );
}
```

---

# 15. 报告页代码骨架

## `app/projects/[id]/report/page.tsx`

```tsx
import { ReportPageClient } from '@/features/report/ReportPageClient';

export default async function ReportPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ReportPageClient projectId={id} />;
}
```

## `lib/clipboard.ts`

```ts
export async function copyToClipboard(text: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
}
```

## `components/reports/ReportViewer.tsx`

```tsx
import ReactMarkdown from 'react-markdown';

export function ReportViewer({ markdown }: { markdown: string }) {
  return (
    <article className="prose prose-invert max-w-none prose-headings:text-white prose-p:text-slate-300 prose-li:text-slate-300">
      <ReactMarkdown>{markdown}</ReactMarkdown>
    </article>
  );
}
```

## `features/report/ReportPageClient.tsx`

```tsx
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import { ProgressIndicator } from '@/components/layout/ProgressIndicator';
import { Button } from '@/components/ui/Button';
import { ReportViewer } from '@/components/reports/ReportViewer';
import { LoadingPanel } from '@/components/states/LoadingPanel';
import { ErrorPanel } from '@/components/states/ErrorPanel';
import { copyToClipboard } from '@/lib/clipboard';
import { getLatestReport, trackEvent } from '@/lib/api';
import type { Report } from '@/lib/types';

export function ReportPageClient({ projectId }: { projectId: string }) {
  const [report, setReport] = useState<Report | null>(null);
  const [loading, setLoading] = useState(true);
  const [copying, setCopying] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getLatestReport(projectId)
      .then((data) => {
        setReport(data.report);
        trackEvent({ project_id: projectId, event_name: 'report_view' });
      })
      .catch((err) => setError(err instanceof Error ? err.message : '加载报告失败。'))
      .finally(() => setLoading(false));
  }, [projectId]);

  async function handleCopy() {
    if (!report) return;
    setCopying(true);
    try {
      await copyToClipboard(report.markdown_content);
      await trackEvent({ project_id: projectId, event_name: 'report_copy' });
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError('复制失败，请手动选择文本复制。');
    } finally {
      setCopying(false);
    }
  }

  if (loading) {
    return <LoadingPanel title="正在加载报告..." description="我们正在读取你的诊断报告。" />;
  }

  if (error && !report) {
    return <ErrorPanel message={error} />;
  }

  if (!report) return null;

  return (
    <PageShell narrow>
      <ProgressIndicator current={4} />

      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <h1 className="text-3xl font-semibold">{report.title || '概念空洞诊断报告'}</h1>
          {report.summary && <p className="mt-2 text-slate-400">{report.summary}</p>}
        </div>
        <div className="flex gap-2">
          <Link href={`/projects/${projectId}/results`}>
            <Button variant="secondary">返回结果</Button>
          </Link>
          <Button onClick={handleCopy} loading={copying}>{copied ? '已复制' : '复制报告'}</Button>
        </div>
      </div>

      {error && <ErrorPanel message={error} className="mb-6" />}

      <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6">
        <ReportViewer markdown={report.markdown_content} />
      </div>
    </PageShell>
  );
}
```

---

# 16. Loading / Error 组件

## `components/states/LoadingPanel.tsx`

```tsx
import { PageShell } from '@/components/layout/PageShell';

export function LoadingPanel({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <PageShell narrow>
      <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-8 text-center">
        <div className="mx-auto mb-5 h-10 w-10 animate-spin rounded-full border-2 border-slate-700 border-t-indigo-400" />
        <h1 className="text-xl font-semibold text-white">{title}</h1>
        {description && <p className="mt-2 text-slate-400">{description}</p>}
      </div>
    </PageShell>
  );
}
```

## `components/states/ErrorPanel.tsx`

```tsx
import { Button } from '@/components/ui/Button';

export function ErrorPanel({
  message,
  className = '',
  onRetry,
}: {
  message: string;
  className?: string;
  onRetry?: () => void;
}) {
  return (
    <div className={`rounded-2xl border border-red-500/30 bg-red-500/10 p-4 ${className}`}>
      <div className="font-medium text-red-100">出现了一点问题</div>
      <p className="mt-1 text-sm text-red-100/80">{message}</p>
      {onRetry && (
        <Button className="mt-3" size="sm" variant="secondary" onClick={onRetry}>
          重试
        </Button>
      )}
    </div>
  );
}
```

---

# 17. 可选：Mock API 模式

如果后端还没完成，可以在 `lib/api.ts` 内增加环境变量切换：

```ts
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === 'true';
```

然后在 `getDiagnosis` 中临时返回：

```ts
import { mockDiagnosis } from './mock-data';

export async function getDiagnosis(projectId: string) {
  if (USE_MOCK) {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return mockDiagnosis;
  }

  return request<DiagnosisPayload>(`/projects/${projectId}/diagnosis`);
}
```

建议 MVP 初期保留 mock 模式，便于设计、前端、AI prompt 并行开发。

---

# 18. MVP 前端开发顺序

## Phase 1：静态页面

```text
1. AppHeader / PageShell / Button / Card / Badge
2. LandingPage
3. NewProjectClient 静态表单
4. ConceptConfirmClient 静态 mock
5. DiagnosisResultsClient 静态 mock
6. ReportPageClient 静态 mock
```

## Phase 2：接 API

```text
1. POST /projects
2. POST /extract-concepts
3. GET /concepts
4. PUT /concepts
5. POST /detect-voids
6. GET /diagnosis
7. POST /candidates/:id/action
8. POST /generate-report
9. GET /report/latest
```

## Phase 3：体验补全

```text
1. Loading 状态
2. Error 状态
3. 空洞反馈
4. 报告复制
5. 移动端适配
6. 埋点
```

---

# 19. 前端验收标准

## 页面级验收

- [ ] `/` 首页可访问；
- [ ] `/new` 输入页可提交；
- [ ] `/projects/:id/concepts` 可确认概念；
- [ ] `/projects/:id/results` 可展示诊断结果；
- [ ] `/projects/:id/report` 可展示和复制报告。

## 交互验收

- [ ] 输入不足有提示；
- [ ] 概念少于 3 个不能诊断；
- [ ] AI 调用中按钮禁用；
- [ ] AI 失败可重试或返回修改；
- [ ] 点击空洞卡片能展示详情；
- [ ] 接受候选概念后状态更新；
- [ ] 复制报告有成功提示。

## 体验验收

- [ ] 首页 10 秒内能理解产品价值；
- [ ] 结果页第一屏能看到关键空洞；
- [ ] 空洞标题不是泛泛建议；
- [ ] 候选概念解释清楚连接了哪些已有概念；
- [ ] 移动端核心流程可用。

---

# 20. 后续 v0.2 前端扩展

## 20.1 项目列表页

```text
/projects
```

展示：

- 项目标题；
- 场景类型；
- 状态；
- 最近更新时间；
- 继续诊断。

## 20.2 重新诊断

结果页增加：

```text
补充概念 → 重新检测 → 对比变化
```

## 20.3 轻量概念图

新增组件：

```text
components/graphs/ConceptGraph.tsx
```

建议使用 React Flow。

## 20.4 场景模板

`/new` 页面增加模板卡片：

- 创业产品诊断；
- 产品方案诊断；
- 论文框架诊断；
- 学习路径诊断。

## 20.5 报告导出

报告页增加：

- 下载 Markdown；
- 导出 PDF；
- 分享链接。

---

# 21. 总结

Concept Void 的前端骨架应该围绕一个最小体验闭环组织：

```text
Landing
→ New Project
→ Concept Confirm
→ Diagnosis Results
→ Void Detail
→ Candidate Action
→ Report
```

v0.1 不要被复杂图谱拖慢。第一版最重要的是让用户在结果页看到一个清晰的结构句式：

```text
你已有 A 和 B，但中间缺少 C。
```

只要这个体验成立，后续再扩展历史项目、概念图谱、重新诊断、团队空间和 LLMOS 级运行时能力。

