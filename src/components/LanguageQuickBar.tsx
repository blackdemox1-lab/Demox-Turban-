import React, { useMemo, useState } from 'react';
import { BookOpen, Search, X } from 'lucide-react';
import { LANGUAGES } from '../data/curriculum';
import { matchLanguagesByQuery } from '../data/courses';

interface LanguageQuickBarProps {
  activeLanguageId: string;
  onSelectLanguage: (id: string) => void;
  onOpenReference: (id: string) => void;
}

export const LanguageQuickBar: React.FC<LanguageQuickBarProps> = ({
  activeLanguageId,
  onSelectLanguage,
  onOpenReference,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const visibleLanguages = useMemo(
    () => matchLanguagesByQuery(LANGUAGES, searchQuery),
    [searchQuery]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (visibleLanguages.length > 0) {
      onSelectLanguage(visibleLanguages[0].id);
      setSearchQuery('');
    }
  };

  return (
    <div
      aria-label="Quick language jump bar"
      className="w-full border-b border-black/6 dark:border-white/8 bg-white/45 dark:bg-slate-950/45 backdrop-blur-xl"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center gap-2 py-2">
        <form onSubmit={handleSubmit} className="relative shrink-0 w-36 sm:w-44">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Find language..."
            aria-label="Quick search languages"
            className="w-full pl-7 pr-6 py-1 rounded-full bg-white/75 dark:bg-slate-900/70 border border-black/10 dark:border-white/12 text-xs text-[#1D1D1F] dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0071E3]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear language search"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </form>

        <div className="flex items-center gap-1.5 overflow-x-auto code-scroll flex-1 min-w-0">
          {visibleLanguages.length === 0 ? (
            <span className="text-xs text-slate-500 px-2 whitespace-nowrap">
              No matching language
            </span>
          ) : (
            visibleLanguages.map((lang) => {
              const isActive = lang.id === activeLanguageId;
              return (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => {
                    onSelectLanguage(lang.id);
                    setSearchQuery('');
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#1D1D1F] text-white dark:bg-[#0071E3] dark:text-white'
                      : 'text-[#1D1D1F]/75 dark:text-slate-300 hover:bg-black/6 dark:hover:bg-white/10 hover:text-[#1D1D1F] dark:hover:text-white'
                  }`}
                >
                  {lang.shortLabel}
                </button>
              );
            })
          )}
        </div>

        <span aria-hidden="true" className="hidden sm:block mx-0.5 h-4 w-px bg-black/12 dark:bg-white/15 shrink-0" />

        <button
          type="button"
          onClick={() => onOpenReference(activeLanguageId)}
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full text-[#0071E3] dark:text-[#60A5FA] hover:bg-[#0071E3]/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <BookOpen className="w-3.5 h-3.5" />
          Reference
        </button>
      </div>
    </div>
  );
};
