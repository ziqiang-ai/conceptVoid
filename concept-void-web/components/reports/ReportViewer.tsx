import ReactMarkdown from "react-markdown";

export function ReportViewer({ markdown }: { markdown: string }) {
  return (
    <article className="prose prose-neutral max-w-none rounded-card border border-line bg-white p-6">
      <ReactMarkdown>{markdown}</ReactMarkdown>
    </article>
  );
}

