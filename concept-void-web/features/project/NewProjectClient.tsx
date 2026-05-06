"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";

export function NewProjectClient() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    window.setTimeout(() => router.push("/projects/demo-project/concepts"), 500);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <form onSubmit={handleSubmit} className="grid gap-4">
        <Card>
          <h1 className="text-2xl font-semibold">新建诊断</h1>
          <p className="mt-2 text-sm text-neutral-600">先输入你正在思考的问题，系统会抽取可诊断的概念空间。</p>
          <div className="mt-6 grid gap-4">
            <label className="grid gap-2 text-sm font-medium">
              项目标题
              <Input name="title" placeholder="例如：AI 教育产品 MVP" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              你想做什么
              <Textarea
                name="goal"
                required
                minLength={20}
                placeholder="描述目标用户、场景、已有想法和你希望解决的问题。"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              已想到的概念
              <Textarea name="concepts" placeholder="用逗号或换行分隔，例如：用户画像、课程内容、AI 助教" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              当前困惑
              <Textarea name="confusion" placeholder="例如：感觉方案不完整，但不知道缺什么。" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              场景
              <Select name="scenario" defaultValue="product">
                <option value="product">产品方案</option>
                <option value="research">研究问题</option>
                <option value="writing">写作框架</option>
                <option value="business">商业判断</option>
                <option value="general">通用</option>
              </Select>
            </label>
          </div>
          <div className="mt-6">
            <Button type="submit" disabled={loading}>
              {loading ? "正在生成概念空间" : "生成概念空间"}
            </Button>
          </div>
        </Card>
      </form>
      <aside className="rounded-card border border-line bg-white p-5">
        <h2 className="font-semibold">输入建议</h2>
        <ul className="mt-4 grid gap-3 text-sm leading-6 text-neutral-600">
          <li>写清楚目标用户或读者。</li>
          <li>列出你已经想到的功能、角色、机制或理论。</li>
          <li>说明当前卡住的地方。</li>
        </ul>
      </aside>
    </div>
  );
}
