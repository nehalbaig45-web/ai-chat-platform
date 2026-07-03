import { useMemo } from "react";
import { Streamdown } from "streamdown";

interface MarkdownMessageProps {
  content: string;
  className?: string;
}

export function MarkdownMessage({ content, className = "" }: MarkdownMessageProps) {
  const renderedContent = useMemo(() => {
    return (
      <div className={`prose prose-invert max-w-none ${className}`}>
        <Streamdown>{content}</Streamdown>
      </div>
    );
  }, [content, className]);

  return renderedContent;
}
