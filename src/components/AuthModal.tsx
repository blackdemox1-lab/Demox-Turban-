import React, { useEffect } from 'react';
import { Bookmark, Cloud, Code2, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { BrandLogo } from './BrandLogo';

export const AuthModal: React.FC = () => {
  const {
    loginModalOpen,
    loginModalReason,
    closeLoginModal,
    signInWithGoogle,
    authBusy,
    authError,
  } = useAuth();

  useEffect(() => {
    if (!loginModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLoginModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [loginModalOpen, closeLoginModal]);

  if (!loginModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={closeLoginModal}
    >
      <div
        className="glass-modal relative w-full max-w-md rounded-3xl p-7 sm:p-8 text-[#1D1D1F] dark:text-[#F5F5F7]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeLoginModal}
          aria-label="Close sign in dialog"
          className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex flex-col items-center text-center">
          <BrandLogo className="h-11 w-[184px]" />

          <h2
            id="auth-modal-title"
            className="mt-6 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white"
          >
            Sign in to DEMOX TURBAN
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-xs">
            {loginModalReason ||
              'Optional account for learners who want to keep lesson progress, bookmarks, and saved code synced everywhere.'}
          </p>
        </div>

        <ul className="mt-6 space-y-3 text-sm text-slate-700 dark:text-slate-200 border-y border-black/8 dark:border-white/10 py-5">
          <li className="flex items-center gap-3">
            <Cloud className="w-4 h-4 text-[#0071E3] shrink-0" />
            <span>Sync completed tutorial lessons across devices</span>
          </li>
          <li className="flex items-center gap-3">
            <Code2 className="w-4 h-4 text-[#0071E3] shrink-0" />
            <span>Save and reopen your Live Editor code snippets</span>
          </li>
          <li className="flex items-center gap-3">
            <Bookmark className="w-4 h-4 text-[#0071E3] shrink-0" />
            <span>Bookmark your favorite programming languages</span>
          </li>
        </ul>

        {authError && (
          <p
            role="alert"
            className="mt-4 px-3.5 py-2.5 rounded-xl bg-red-500/10 border border-red-500/25 text-xs font-medium text-red-700 dark:text-red-300"
          >
            {authError}
          </p>
        )}

        <div className="mt-6 space-y-3">
          <button
            type="button"
            disabled={authBusy}
            onClick={() => void signInWithGoogle()}
            className="w-full inline-flex items-center justify-center gap-3 px-5 py-3 text-sm font-semibold rounded-full bg-[#0071E3] hover:bg-[#0062C4] disabled:opacity-60 text-white transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0071E3]"
          >
            <svg
              aria-hidden="true"
              className="w-4 h-4 shrink-0"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path
                d="M21.8 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.5c-.2 1.2-1 2.3-2 3v2.5h3.2c1.9-1.7 3.1-4.3 3.1-7.4Z"
                fill="#FFFFFF"
              />
              <path
                d="M12 22c2.7 0 5-.9 6.7-2.4l-3.2-2.5c-.9.6-2.1 1-3.5 1-2.7 0-4.9-1.8-5.7-4.2H3v2.6C4.7 19.8 8.1 22 12 22Z"
                fill="#E2E8F0"
              />
              <path
                d="M6.3 13.9c-.2-.6-.3-1.2-.3-1.9s.1-1.3.3-1.9V7.5H3C2.4 8.9 2 10.4 2 12s.4 3.1 1 4.5l3.3-2.6Z"
                fill="#CBD5E1"
              />
              <path
                d="M12 5.9c1.5 0 2.8.5 3.9 1.5l2.9-2.9C17 2.9 14.7 2 12 2 8.1 2 4.7 4.2 3 7.5l3.3 2.6C7.1 7.7 9.3 5.9 12 5.9Z"
                fill="#F8FAFC"
              />
            </svg>
            {authBusy ? 'Signing in...' : 'Continue with Google'}
          </button>

          <button
            type="button"
            onClick={closeLoginModal}
            className="w-full py-2.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            Continue learning without signing in
          </button>
        </div>
      </div>
    </div>
  );
};
