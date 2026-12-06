import React from "react";

interface MarkdownRendererProps {
  content: string;
}

function renderInline(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-[var(--fg-primary)]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2 py-1 font-mono text-[0.85em] text-[var(--fg-primary)]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const blocks: React.ReactNode[] = [];
  let listItems: string[] = [];
  let codeLines: string[] = [];
  let inCodeBlock = false;

  const flushList = (keyBase: number) => {
    if (listItems.length === 0) return;
    blocks.push(
      <ul
        key={`list-${keyBase}`}
        className="my-4 space-y-2 pl-5 text-base leading-relaxed text-[var(--fg-secondary)] list-disc"
      >
        {listItems.map((item, i) => (
          <li key={i}>{renderInline(item)}</li>
        ))}
      </ul>
    );
    listItems = [];
  };

  lines.forEach((rawLine, index) => {
    const line = rawLine.trimEnd();

    if (line.trim().startsWith("```")) {
      flushList(index);
      if (!inCodeBlock) {
        inCodeBlock = true;
        codeLines = [];
      } else {
        inCodeBlock = false;
        blocks.push(
          <pre
            key={`code-${index}`}
            className="my-5 overflow-x-auto rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4 font-mono text-xs leading-relaxed text-[var(--fg-primary)]"
          >
            <code>{codeLines.join("\n")}</code>
          </pre>
        );
        codeLines = [];
      }
      return;
    }

    if (inCodeBlock) {
      codeLines.push(rawLine);
      return;
    }

    const trimmed = line.trim();
    if (!trimmed) {
      flushList(index);
      return;
    }

    if (trimmed.startsWith("### ")) {
      flushList(index);
      blocks.push(
        <h3
          key={`h3-${index}`}
          className="mt-8 mb-3 text-lg font-medium text-[var(--fg-primary)]"
        >
          {renderInline(trimmed.slice(4))}
        </h3>
      );
      return;
    }

    if (trimmed.startsWith("## ")) {
      flushList(index);
      blocks.push(
        <h2
          key={`h2-${index}`}
          className="mt-10 mb-4 text-xl font-medium text-[var(--fg-primary)] sm:text-2xl"
        >
          {renderInline(trimmed.slice(3))}
        </h2>
      );
      return;
    }

    if (trimmed.startsWith("# ")) {
      flushList(index);
      blocks.push(
        <h2
          key={`h1-${index}`}
          className="mt-10 mb-4 text-2xl font-medium text-[var(--fg-primary)]"
        >
          {renderInline(trimmed.slice(2))}
        </h2>
      );
      return;
    }

    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      listItems.push(trimmed.slice(2));
      return;
    }

    flushList(index);
    blocks.push(
      <p
        key={`p-${index}`}
        className="my-4 max-w-[68ch] text-base leading-relaxed text-[var(--fg-secondary)]"
      >
        {renderInline(trimmed)}
      </p>
    );
  });

  flushList(lines.length);

  return <div className="space-y-1">{blocks}</div>;
}
