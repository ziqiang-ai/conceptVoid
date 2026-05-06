"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Toast } from "@/components/ui/Toast";
import { ReportViewer } from "@/components/reports/ReportViewer";
import { copyToClipboard } from "@/lib/clipboard";
import { mockReport } from "@/lib/mock-data";

export function ReportPageClient({ projectId }: { projectId: string }) {
  const [message, setMessage] = useState("");

  async function copyReport() {
    await copyToClipboard(mockReport.markdown);
    setMessage("报告已复制");
    window.setTimeout(() => setMessage(""), 1600);
  }

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-neutral-500">项目 {projectId}</p>
          <h1 className="mt-2 text-2xl font-semibold">诊断报告</h1>
        </div>
        <Button onClick={copyReport}>复制报告</Button>
      </div>
      <ReportViewer markdown={mockReport.markdown} />
      <Toast message={message} />
    </div>
  );
}

