import React, { useMemo } from "react";
import { marked } from "marked";
import { Textarea } from "../ui/textarea";

interface LiveMarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
}

const LiveMarkdownEditor = ({ value, onChange }: LiveMarkdownEditorProps) => {
  const handleInputChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(event.target.value);
  };

  // Convert markdown to HTML string using marked
  const htmlOutput = useMemo(() => marked(value), [value]);

  return (
    <div className="flex gap-5 h-[400px]">
      <Textarea
        rows={10}
        className="w-1/2 min-h-full resize-none"
        value={value}
        onChange={handleInputChange}
        placeholder="# Enter your Markdown here..."
      />
      <div
        className="w-1/2 p-3 border rounded-md overflow-y-auto bg-muted/50 prose prose-sm max-w-none dark:prose-invert"
        dangerouslySetInnerHTML={{ __html: htmlOutput }}
      />
    </div>
  );
};

export default LiveMarkdownEditor;
