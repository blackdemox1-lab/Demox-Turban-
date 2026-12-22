import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Code2, LogIn, LogOut, Menu, Sparkles, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useAuth } from '../context/AuthContext';

interface HeaderProps {
  completedCount: number;
  totalCount: number;
  onOpenEditor: () => void;
  onOpenAi: () => void;
}

const NAV_LINKS = [
  { label: 'Live Editor', href: '#editor' },
  { label: 'Languages', href: '#languages' },
  { label: 'Tutorials', href: '#tutorials' },
  { label: 'View Code', href: '#view-code' },
];

export const Header: React.FC<HeaderProps> = ({
  completedCount,
  totalCount,
  onOpenEditor,
  onOpenAi,
}) => {
  const { user, authReady, authBusy, openLoginModal, logOut, savedSnippets } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setAccountOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAccountOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const firstName =
    user?.displayName?.trim().split(/\s+/)[0] ||
    user?.email?.split('@')[0] ||
    'Account';
  const initials = firstName.slice(0, 1).toUpperCase();

  return (
    <header className="sticky top-0 z-40 w-full glass-nav transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark + logo */}
        <a
          href="#top"
          aria-label="DEMOX TURBAN home"
          className="inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] rounded-xl"
        >
          <BrandLogo className="h-9 w-[156px]" />
        </a>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#1D1D1F]/80 dark:text-[#F5F5F7]/80"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#0071E3] dark:hover:text-[#4DA3FF] transition-colors duration-150 whitespace-nowrap shrink-0 hover:underline underline-offset-4 decoration-[#0071E3]"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenAi}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#07140E] hover:bg-[#0D2419] border border-emerald-500/40 text-emerald-300 text-xs font-mono font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            DEMOX AI
          </button>
        </nav>

        {/* Zone 3: 1 primary auth / account control */}
        <div className="flex items-center gap-2 shrink-0" ref={menuRef}>
          {authReady && user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setAccountOpen((open) => !open)}
                aria-expanded={accountOpen}
                aria-haspopup="menu"
                aria-label="Open account menu"
                className="inline-flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full glass-subtle hover:bg-white/90 dark:hover:bg-slate-800/80 text-sm font-medium text-[#1D1D1F] dark:text-[#F5F5F7] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
              >
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={firstName}
                    referrerPolicy="no-referrer"
                    className="w-7 h-7 rounded-full object-cover"
                  />
                ) : (
                  <span className="w-7 h-7 rounded-full bg-[#0071E3] text-white text-xs font-semibold flex items-center justify-center">
                    {initials}
                  </span>
                )}
                <span className="hidden sm:inline max-w-[100px] truncate">{firstName}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
              </button>

              {accountOpen && (
                <div
                  role="menu"
                  className="glass-modal absolute right-0 mt-2.5 w-64 rounded-2xl p-2 text-sm text-[#1D1D1F] dark:text-[#F5F5F7] z-50"
                >
                  <div className="px-3 py-2.5 border-b border-black/8 dark:border-white/10">
                    <p className="font-semibold truncate">{user.displayName || firstName}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                      {user.email}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 tabular-nums">
                      {completedCount}/{totalCount} lessons · {savedSnippets.length} saved
                    </p>
                  </div>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setAccountOpen(false);
                      onOpenEditor();
                    }}
                    className="w-full mt-1 flex items-center gap-2.5 px-3 py-2 rounded-xl text-left hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <Code2 className="w-4 h-4 text-[#0071E3]" />
                    Open saved snippets
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    disabled={authBusy}
                    onClick={() => {
                      setAccountOpen(false);
                      void logOut();
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-red-600 dark:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    Log out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => openLoginModal()}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0071E3] hover:bg-[#0062C4] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0071E3]"
            >
              <LogIn className="w-4 h-4" />
              Log In
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-black/8 dark:border-white/10 px-5 py-3 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 text-sm font-medium text-[#1D1D1F] dark:text-[#F5F5F7] hover:text-[#0071E3] border-b border-black/5 dark:border-white/5"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenAi();
            }}
            className="w-full py-2.5 text-left text-sm font-mono font-semibold text-emerald-700 dark:text-emerald-300 inline-flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-emerald-500" />
            DEMOX AI Terminal
          </button>
        </div>
      )}
    </header>
  );
};
