import React, { useState } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { OWNER_INFO } from '../data/curriculum';
import { BrandLogo } from './BrandLogo';
import { SafeImage } from './SafeImage';

const OWNER_PHOTO_IMG = '/assets/aistudio/1789045521070_56bf0780.png';

const TOPICS = [
  'Tutorial Question',
  'Live Editor Help',
  'Request a Language',
  'Contact the Owner (Mbuusi Peter)',
];

export const OwnerSupportFooter: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [showComposer, setShowComposer] = useState(false);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OWNER_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const mailtoHref = `mailto:${OWNER_INFO.email}?subject=${encodeURIComponent(
    `[DEMOX TURBAN] ${topic}`
  )}&body=${encodeURIComponent(
    `Hello ${OWNER_INFO.name},\n\n${message || 'I have a question about DEMOX TURBAN.'}\n\n— ${
      senderName || 'A DEMOX TURBAN learner'
    }`
  )}`;

  return (
    <footer
      id="support"
      className="border-t border-black/8 dark:border-white/10 bg-white/45 dark:bg-slate-950/45 backdrop-blur-2xl"
    >
      {/* Owner & Email Support Band */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-4">
            <figure className="max-w-[300px] mx-auto lg:mx-0">
              <div className="aspect-[4/5] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
                <SafeImage
                  src={OWNER_PHOTO_IMG}
                  alt="Portrait of Mbuusi Peter, Founder and Lead Educator of DEMOX TURBAN"
                  className="w-full h-full object-cover object-bottom"
                  fallbackTitle="Mbuusi Peter"
                  fallbackSubtitle="Founder, DEMOX TURBAN"
                />
              </div>
              <figcaption className="mt-3 text-xs text-slate-600 dark:text-slate-400">
                <span className="font-semibold text-slate-900 dark:text-slate-100">{OWNER_INFO.name}</span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span>{OWNER_INFO.role}</span>
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-8">
            <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
              Owner &amp; Learner Support
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50 text-balance">
              Created and supported by {OWNER_INFO.name}
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              Need help understanding a programming concept, troubleshooting code in the live preview editor, or explaining feedback directly to the owner? Reach out to <strong className="font-semibold text-slate-900 dark:text-white">{OWNER_INFO.name}</strong> ({OWNER_INFO.role}) by email — include the language name, the code snippet you tried, and what you expected to see.
            </p>

            {/* Support Email Action Row */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${OWNER_INFO.email}?subject=${encodeURIComponent('[DEMOX TURBAN] Support Request')}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0071E3] hover:bg-[#0062C4] rounded-full transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                Email {OWNER_INFO.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-full glass-subtle text-[#1D1D1F] dark:text-slate-200 hover:bg-white/90 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    Email copied
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy address
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setShowComposer((s) => !s)}
                className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-semibold text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
              >
                {showComposer ? 'Hide message draft' : 'Draft support email'}
              </button>
            </div>

            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              Direct owner contact: {OWNER_INFO.name}
              <span className="mx-1.5" aria-hidden="true">·</span>
              {OWNER_INFO.responseTime}
            </p>

            {/* Expandable Pre-filled Support Email Composer */}
            {showComposer && (
              <div className="mt-6 p-5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="support-topic"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                    >
                      Topic
                    </label>
                    <select
                      id="support-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    >
                      {TOPICS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="support-name"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                    >
                      Your name
                    </label>
                    <input
                      id="support-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Optional"
                      className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="support-message"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                  >
                    Explain your question or feedback for {OWNER_INFO.name}
                  </label>
                  <textarea
                    id="support-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Mention the language, lesson step, or code question..."
                    className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600 resize-y"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Opens your email app addressed to {OWNER_INFO.email}
                  </span>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-500 rounded-lg transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Open in email app
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Quiet Footer Bar */}
      <div className="border-t border-black/8 dark:border-white/10 bg-white/30 dark:bg-slate-950/50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
            <BrandLogo className="h-11 w-[184px]" />
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Owner: {OWNER_INFO.name}
              <span className="mx-1.5" aria-hidden="true">·</span>
              <a
                href={`mailto:${OWNER_INFO.email}`}
                className="hover:text-blue-700 dark:hover:text-blue-400 underline underline-offset-2"
              >
                {OWNER_INFO.email}
              </a>
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600 dark:text-slate-400">
            <a href="#languages" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              Languages
            </a>
            <a href="#tutorials" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              Tutorials
            </a>
            <a href="#editor" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              Live Editor
            </a>
            <a href="#view-code" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              View Code
            </a>
            <span className="text-slate-400 dark:text-slate-500 tabular-nums">
              © 2026 {OWNER_INFO.name}
            </span>
          </nav>
        </div>
      </div>
    </footer>
  );
};
