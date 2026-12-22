import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Lightbulb,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { QuizQuestion } from '../data/curriculum';
import { LessonExercise } from '../data/courseTypes';

interface LessonQuickCheckProps {
  lessonId: string;
  quiz: QuizQuestion;
  exercise: LessonExercise;
  isLessonDone: boolean;
  onMarkComplete: () => void;
  onJumpToEditor: () => void;
}

export const LessonQuickCheck: React.FC<LessonQuickCheckProps> = ({
  lessonId,
  quiz,
  exercise,
  isLessonDone,
  onMarkComplete,
  onJumpToEditor,
}) => {
  const [activeTab, setActiveTab] = useState<'quiz' | 'exercise'>('quiz');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [showHint, setShowHint] = useState(false);

  // Reset interactive state whenever the student moves to a new lesson
  useEffect(() => {
    setSelectedIndex(null);
    setSubmitted(false);
    setShowHint(false);
  }, [lessonId]);

  const isCorrect = submitted && selectedIndex === quiz.correctIndex;

  const handleSubmit = () => {
    if (selectedIndex === null) return;
    setSubmitted(true);
  };

  const handleRetry = () => {
    setSelectedIndex(null);
    setSubmitted(false);
  };

  return (
    <section
      aria-label="Quick check and practice exercise"
      className="glass-panel rounded-3xl p-5 sm:p-7 space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/8 dark:border-white/10 pb-4">
        <div className="flex items-center gap-2.5 min-w-0">
          <ClipboardCheck className="w-5 h-5 text-[#0071E3] dark:text-[#60A5FA] shrink-0" />
          <div>
            <h3 className="text-lg font-semibold font-display text-[#1D1D1F] dark:text-white leading-snug">
              Quick Check &amp; Practice
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Test your understanding before moving to the next lesson
            </p>
          </div>
        </div>

        {/* Interactive segmented filter control */}
        <div
          role="tablist"
          aria-label="Switch between mini-quiz and practice exercise"
          className="flex items-center gap-1 p-1 rounded-xl bg-black/5 dark:bg-white/10 shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'quiz'}
            onClick={() => setActiveTab('quiz')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'quiz'
                ? 'bg-white dark:bg-slate-800 text-[#1D1D1F] dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-[#1D1D1F] dark:hover:text-white'
            }`}
          >
            Mini-Quiz
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'exercise'}
            onClick={() => setActiveTab('exercise')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'exercise'
                ? 'bg-white dark:bg-slate-800 text-[#1D1D1F] dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-[#1D1D1F] dark:hover:text-white'
            }`}
          >
            Exercise
          </button>
        </div>
      </div>

      {activeTab === 'quiz' ? (
        <div className="space-y-4">
          <p className="text-sm sm:text-[15px] font-medium text-[#1D1D1F] dark:text-slate-100 leading-relaxed">
            {quiz.question}
          </p>

          <div className="space-y-2" role="radiogroup" aria-label={quiz.question}>
            {quiz.options.map((option, idx) => {
              const isSelected = selectedIndex === idx;
              const isRightOption = idx === quiz.correctIndex;

              let optionClasses =
                'border-black/10 dark:border-white/10 bg-white/60 dark:bg-slate-900/40 text-slate-800 dark:text-slate-200 hover:bg-white/95 dark:hover:bg-slate-800/70';

              if (submitted) {
                if (isRightOption) {
                  optionClasses =
                    'border-emerald-500/50 bg-emerald-500/12 text-emerald-900 dark:text-emerald-200';
                } else if (isSelected && !isRightOption) {
                  optionClasses =
                    'border-red-500/50 bg-red-500/10 text-red-900 dark:text-red-200';
                } else {
                  optionClasses =
                    'border-black/8 dark:border-white/8 bg-white/30 dark:bg-slate-900/20 text-slate-500 dark:text-slate-400 opacity-75';
                }
              } else if (isSelected) {
                optionClasses =
                  'border-[#0071E3] bg-[#0071E3]/10 text-[#0B2A4A] dark:text-white ring-1 ring-[#0071E3]/40';
              }

              return (
                <button
                  key={`${lessonId}-opt-${idx}`}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={submitted}
                  onClick={() => setSelectedIndex(idx)}
                  className={`w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-sm leading-relaxed flex items-start gap-3 transition-colors ${
                    submitted ? 'cursor-default' : 'cursor-pointer'
                  } ${optionClasses}`}
                >
                  <span className="font-mono text-xs font-semibold shrink-0 mt-0.5 tabular-nums opacity-70">
                    {String.fromCharCode(65 + idx)}.
                  </span>
                  <span className="flex-1">{option}</span>
                  {submitted && isRightOption && (
                    <CheckCircle2
                      className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                      aria-label="Correct answer"
                    />
                  )}
                  {submitted && isSelected && !isRightOption && (
                    <XCircle
                      className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5"
                      aria-label="Incorrect choice"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {!submitted ? (
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleSubmit}
                disabled={selectedIndex === null}
                className="px-5 py-2.5 rounded-full bg-[#0071E3] hover:bg-[#0062C4] disabled:opacity-45 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Check Answer
              </button>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Select one option to see instant feedback.
              </span>
            </div>
          ) : (
            <div className="pt-2 space-y-3">
              <div
                role="status"
                className={`p-4 rounded-xl border text-xs sm:text-sm leading-relaxed flex items-start gap-2.5 ${
                  isCorrect
                    ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-950 dark:text-emerald-100'
                    : 'border-amber-500/40 bg-amber-500/10 text-amber-950 dark:text-amber-100'
                }`}
              >
                {isCorrect ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                )}
                <div>
                  <p className="font-semibold">
                    {isCorrect ? 'Correct answer!' : 'Not quite — review the right answer:'}
                  </p>
                  <p className="mt-1 opacity-90">{quiz.explanation}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {isCorrect && !isLessonDone && (
                  <button
                    type="button"
                    onClick={onMarkComplete}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Mark Lesson Complete
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleRetry}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full glass-subtle text-xs font-semibold text-[#1D1D1F] dark:text-white hover:bg-white/90 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Try Again
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#0071E3] dark:text-[#60A5FA]">
              Hands-on Task
            </p>
            <p className="text-sm sm:text-[15px] text-[#1D1D1F] dark:text-slate-100 leading-relaxed">
              {exercise.prompt}
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong className="font-semibold text-[#1D1D1F] dark:text-white">Goal:</strong>{' '}
              {exercise.goal}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onJumpToEditor}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0071E3] hover:bg-[#0062C4] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Code2 className="w-3.5 h-3.5" />
              Open Live Editor
            </button>
            <button
              type="button"
              onClick={() => setShowHint((prev) => !prev)}
              aria-expanded={showHint}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full glass-subtle text-xs font-semibold text-[#1D1D1F] dark:text-white hover:bg-white/90 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
              {showHint ? 'Hide Hint' : 'Show Hint'}
            </button>
          </div>

          {showHint && (
            <div className="p-4 rounded-xl border border-amber-500/30 bg-amber-500/8 text-xs sm:text-sm text-amber-950 dark:text-amber-100 leading-relaxed">
              <strong className="font-semibold">Hint:</strong> {exercise.hint}
            </div>
          )}
        </div>
      )}
    </section>
  );
};
