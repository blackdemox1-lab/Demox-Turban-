import React, { useState } from 'react';
import { Check, Copy, Play } from 'lucide-react';
import { CourseLineNote, LessonCodeExample } from '../data/courseTypes';

interface LessonExampleCardProps {
  example: LessonCodeExample;
  lineNotes?: CourseLineNote[];
  onLoadExample: (example: LessonCodeExample) => void;
}

export const LessonExampleCard: React.FC<LessonExampleCardProps> = ({
  example,
  lineNotes,
  onLoadExample,
}) => {
  const [copied, setCopied] = useState(false);
  const [selectedLine, setSelectedLine] = useState<number | null>(null);

  const lines = example.code.split('\n');
  const noteMap = new Map((lineNotes ?? []).map((n) => [n.line, n.note]));

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(example.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="space-y-2.5">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-medium text-[#0071E3] dark:text-[#60A5FA]">
            {example.label}
          </p>
          <h4 className="text-base font-semibold font-display text-[#1D1D1F] dark:text-white leading-snug">
            {example.title}
          </h4>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed max-w-2xl">
            {example.description}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => void handleCopy()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-subtle text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-white/90 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onLoadExample(example)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0071E3]/12 hover:bg-[#0071E3]/20 text-[#0071E3] dark:text-[#60A5FA] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            Try in Editor
          </button>
        </div>
      </div>

      <div className="rounded-2xl overflow-hidden bg-[#0B1120] border border-white/10">
        {lines.map((lineText, idx) => {
          const lineNo = idx + 1;
          const note = noteMap.get(lineNo);
          const isActive = selectedLine === lineNo;
          return (
            <div key={`${example.id}-line-${lineNo}`}>
              <button
                type="button"
                onClick={() => (note ? setSelectedLine(isActive ? null : lineNo) : undefined)}
                className={`w-full text-left flex items-start gap-3 px-4 py-1.5 font-mono text-xs sm:text-[13px] transition-colors ${
                  note ? 'cursor-pointer' : 'cursor-default'
                } ${
                  isActive
                    ? 'bg-blue-500/25 text-white'
                    : note
                      ? 'text-slate-200 hover:bg-white/6'
                      : 'text-slate-200'
                }`}
              >
                <span className="w-5 text-right text-slate-500 select-none shrink-0 tabular-nums">
                  {lineNo}
                </span>
                <span className="flex-1 whitespace-pre-wrap break-words">{lineText || ' '}</span>
                {note && (
                  <span className="text-[11px] font-sans font-medium text-blue-300 shrink-0">
                    Note
                  </span>
                )}
              </button>
              {isActive && note && (
                <div className="px-4 py-2 pl-12 bg-blue-950/60 border-y border-blue-500/20 text-xs text-blue-100 leading-relaxed">
                  {note}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </article>
  );
};
