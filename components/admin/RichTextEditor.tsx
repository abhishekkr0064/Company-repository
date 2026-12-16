'use client';

import React, { useRef } from 'react';
import { Bold, Code, Heading2, Italic, Link2, List, Quote } from 'lucide-react';

export default function RichTextEditor({
  value,
  onChange,
  placeholder = 'Write formatted article content…',
}: {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
}) {
  const editorRef = useRef<HTMLDivElement>(null);

  const exec = (command: string, arg?: string) => {
    if (typeof document === 'undefined') return;
    document.execCommand(command, false, arg);
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-white/15 overflow-hidden bg-white dark:bg-[#080B16]">
      <div className="flex flex-wrap items-center gap-1 border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0C1020] px-2.5 py-2">
        <button
          type="button"
          onClick={() => exec('bold')}
          className="rounded p-1.5 hover:bg-slate-200 dark:hover:bg-white/10"
          title="Bold"
        >
          <Bold className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => exec('italic')}
          className="rounded p-1.5 hover:bg-slate-200 dark:hover:bg-white/10"
          title="Italic"
        >
          <Italic className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => exec('formatBlock', 'h2')}
          className="rounded p-1.5 hover:bg-slate-200 dark:hover:bg-white/10"
          title="Heading"
        >
          <Heading2 className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => exec('insertUnorderedList')}
          className="rounded p-1.5 hover:bg-slate-200 dark:hover:bg-white/10"
          title="Bullet list"
        >
          <List className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => exec('formatBlock', 'blockquote')}
          className="rounded p-1.5 hover:bg-slate-200 dark:hover:bg-white/10"
          title="Quote"
        >
          <Quote className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => {
            const url = typeof window !== 'undefined' ? window.prompt('Enter URL (https://...)') : '';
            if (url && /^https?:\/\//i.test(url)) {
              exec('createLink', url);
            }
          }}
          className="rounded p-1.5 hover:bg-slate-200 dark:hover:bg-white/10"
          title="Link"
        >
          <Link2 className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => exec('formatBlock', 'pre')}
          className="rounded p-1.5 hover:bg-slate-200 dark:hover:bg-white/10"
          title="Code block"
        >
          <Code className="h-3.5 w-3.5" />
        </button>
      </div>
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        data-placeholder={placeholder}
        onInput={(e) => onChange((e.currentTarget as HTMLDivElement).innerHTML)}
        dangerouslySetInnerHTML={{ __html: value }}
        className="min-h-[200px] p-4 text-sm leading-relaxed focus:outline-none prose prose-sm dark:prose-invert max-w-none"
      />
    </div>
  );
}
