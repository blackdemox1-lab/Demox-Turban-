import React, { useState } from 'react';
import { Code2, FileCode2, FolderOpen, Layers, Terminal } from 'lucide-react';
import { SafeImage } from './SafeImage';

type GuideTab = 'inspect' | 'syntax' | 'console' | 'files';

interface DomNode {
  id: string;
  label: string;
  tag: string;
  cssRule: string;
  box: { margin: number; border: number; padding: number; content: string };
  note: string;
}

const DOM_NODES: DomNode[] = [
  {
    id: 'header',
    label: '<header> Navigation',
    tag: '<header class="site-header">',
    cssRule: 'display: flex; align-items: center; justify-content: space-between; padding: 16px 24px;',
    box: { margin: 0, border: 1, padding: 16, content: '100% × 64px' },
    note: 'Uses Flexbox to keep the logo, links, and button aligned on one horizontal line.',
  },
  {
    id: 'title',
    label: '<h1> Main Heading',
    tag: '<h1 class="hero-title">',
    cssRule: 'font-size: 44px; line-height: 1.1; margin: 0 0 16px; color: #0F172A;',
    box: { margin: 16, border: 0, padding: 0, content: '520px × 96px' },
    note: 'Top semantic heading. Inspecting font-size and line-height reveals why the text feels balanced.',
  },
  {
    id: 'button',
    label: '<button> Primary Action',
    tag: '<button class="cta-btn">',
    cssRule: 'padding: 12px 22px; background: #1D4ED8; color: #FFFFFF; border-radius: 8px;',
    box: { margin: 0, border: 0, padding: 12, content: '164px × 44px' },
    note: 'Comfortable click target padding around the label makes the button easy to tap on mobile.',
  },
];

const FILE_TREE = [
  {
    path: 'index.html',
    role: 'Entry point loaded first by the browser; links fonts, metadata, and scripts.',
  },
  {
    path: 'src/App.tsx',
    role: 'Main React component connecting page sections and shared state.',
  },
  {
    path: 'src/styles.css',
    role: 'Design tokens, dark mode rules, spacing, and typography.',
  },
  {
    path: 'src/utils/runner.ts',
    role: 'Reusable helper logic kept separate from UI markup so it stays readable.',
  },
  {
    path: 'README.md',
    role: 'Human-readable guide explaining what the project does and how to run it.',
  },
];

const TUTORIAL_VIEWER_IMG = '/src/assets/images/tutorial_code_viewer_1797972261940.jpg';

export const CodeViewerGuide: React.FC = () => {
  const [tab, setTab] = useState<GuideTab>('inspect');
  const [selectedNodeId, setSelectedNodeId] = useState(DOM_NODES[0].id);
  const [formattedSyntax, setFormattedSyntax] = useState(true);
  const [selectedFile, setSelectedFile] = useState(FILE_TREE[0].path);

  const selectedNode = DOM_NODES.find((n) => n.id === selectedNodeId) || DOM_NODES[0];
  const fileInfo = FILE_TREE.find((f) => f.path === selectedFile) || FILE_TREE[0];

  return (
    <section id="view-code" className="py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-12">
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#1D1D1F] dark:text-white text-balance">
              How to view and inspect your code
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              Writing code is only half the skill—knowing how to open, inspect, and read code makes you dramatically faster at spotting mistakes and learning from real websites. Explore all four essential techniques below.
            </p>

            {/* Interactive Mode Tabs */}
            <div className="mt-8 flex flex-wrap gap-1.5 p-1 glass-subtle rounded-full w-fit">
              {(
                [
                  { id: 'inspect', label: 'Inspect DOM & CSS', icon: Layers },
                  { id: 'syntax', label: 'Read Structure', icon: Code2 },
                  { id: 'console', label: 'Console & Errors', icon: Terminal },
                  { id: 'files', label: 'Project Files', icon: FolderOpen },
                ] as const
              ).map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-full transition-colors whitespace-nowrap cursor-pointer ${
                    tab === id
                      ? 'bg-[#1D1D1F] text-white dark:bg-[#0071E3] dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#1D1D1F] dark:hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden glass-panel p-1.5">
              <div className="w-full h-full rounded-[20px] overflow-hidden">
                <SafeImage
                  src={TUTORIAL_VIEWER_IMG}
                  alt="Dual screen programming workspace showing structured code beside a live rendered layout"
                  className="w-full h-full object-cover"
                  fallbackTitle="Dual-pane code viewing"
                  fallbackSubtitle="Code editor beside live browser preview"
                />
              </div>
            </div>
            <p className="mt-2.5 text-xs text-slate-500 dark:text-slate-400">
              Shortcut: press <span className="font-mono font-medium text-[#1D1D1F] dark:text-slate-200">F12</span> or{' '}
              <span className="font-mono font-medium text-[#1D1D1F] dark:text-slate-200">Ctrl+Shift+I</span> (Mac:{' '}
              <span className="font-mono font-medium text-[#1D1D1F] dark:text-slate-200">Cmd+Option+I</span>) on any webpage to open DevTools.
            </p>
          </div>
        </div>

        {/* Interactive Inspector Card */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          {tab === 'inspect' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                  Click a sample element to inspect its CSS box model
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                  Browser DevTools highlights every element's margin, border, padding, and content size so you always know why something shifted.
                </p>
                <div className="mt-5 space-y-2.5">
                  {DOM_NODES.map((node) => {
                    const active = node.id === selectedNode.id;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setSelectedNodeId(node.id)}
                        className={`w-full text-left px-4 py-3 rounded-lg border transition-colors cursor-pointer ${
                          active
                            ? 'bg-blue-50 dark:bg-blue-950/30 border-blue-600 text-blue-900 dark:text-blue-200'
                            : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-400'
                        }`}
                      >
                        <div className="text-sm font-semibold">{node.label}</div>
                        <div className="font-mono text-xs opacity-75 mt-0.5">{node.tag}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-[#0F172A] text-slate-100 font-mono text-xs leading-relaxed overflow-x-auto">
                  <div className="text-slate-400 mb-1">Computed CSS rules</div>
                  <div className="text-blue-300">{selectedNode.tag}</div>
                  <div className="text-emerald-300 mt-1">{selectedNode.cssRule}</div>
                </div>

                {/* Simplified visual Box Model */}
                <div className="p-4 rounded-lg bg-amber-50/80 dark:bg-amber-950/20 border border-dashed border-amber-400 text-center">
                  <div className="text-[11px] font-mono text-amber-800 dark:text-amber-300 mb-2 tabular-nums">
                    Margin: {selectedNode.box.margin}px
                  </div>
                  <div className="p-3 rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-400 dark:border-slate-600">
                    <div className="text-[11px] font-mono text-slate-600 dark:text-slate-300 mb-2 tabular-nums">
                      Border: {selectedNode.box.border}px · Padding: {selectedNode.box.padding}px
                    </div>
                    <div className="py-3 px-4 rounded bg-blue-100 dark:bg-blue-900/50 text-blue-900 dark:text-blue-100 font-mono text-xs font-semibold tabular-nums">
                      Content: {selectedNode.box.content}
                    </div>
                  </div>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300">{selectedNode.note}</p>
              </div>
            </div>
          )}

          {tab === 'syntax' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                    Why formatting and color help you read code faster
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                    Toggle between unformatted plain text and structured indentation to see why programmers rely on clean editors.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setFormattedSyntax((f) => !f)}
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-blue-600 text-white hover:bg-slate-800 dark:hover:bg-blue-500 transition-colors cursor-pointer"
                >
                  {formattedSyntax ? 'Show unformatted text' : 'Show formatted code'}
                </button>
              </div>

              <div className="p-5 rounded-lg bg-[#0F172A] text-slate-100 font-mono text-sm leading-7 overflow-x-auto">
                {formattedSyntax ? (
                  <pre className="m-0">
                    <span className="text-purple-300">function</span>{' '}
                    <span className="text-blue-300">welcomeStudent</span>
                    (name) {'{\n'}
                    {'  '}
                    <span className="text-purple-300">const</span> greeting ={' '}
                    <span className="text-emerald-300">"Welcome, "</span> + name;{'\n'}
                    {'  '}
                    <span className="text-purple-300">return</span> greeting;{'\n'}
                    {'}'}
                  </pre>
                ) : (
                  <pre className="m-0 text-slate-300">
                    {'function welcomeStudent(name){const greeting="Welcome, "+name;return greeting;}'}
                  </pre>
                )}
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Keywords (purple), function names (blue), and text strings (green) make logical structure effortless to scan at a glance.
              </p>
            </div>
          )}

          {tab === 'console' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                  How to read console logs and error messages
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  <li>
                    <strong className="text-slate-900 dark:text-white">1. Read the error type first:</strong>{' '}
                    <span className="font-mono text-xs">ReferenceError</span> usually means a misspelled variable name, while <span className="font-mono text-xs">SyntaxError</span> means a missing bracket or quote.
                  </li>
                  <li>
                    <strong className="text-slate-900 dark:text-white">2. Jump straight to the line number:</strong>{' '}
                    The end of the message shows <span className="font-mono text-xs">script.js:4</span> — open line 4 and check right above it too.
                  </li>
                  <li>
                    <strong className="text-slate-900 dark:text-white">3. Test values step by step:</strong>{' '}
                    Insert <span className="font-mono text-xs">console.log(value)</span> right before the problem line in the Live Editor above.
                  </li>
                </ul>
              </div>
              <div className="p-5 rounded-lg bg-[#0F172A] font-mono text-xs space-y-2.5 leading-relaxed">
                <div className="text-emerald-300">&gt; console.log("Starting quiz...")</div>
                <div className="text-slate-300">Starting quiz...</div>
                <div className="text-amber-300 pt-2">WRN Image missing alt text (index.html:12)</div>
                <div className="text-red-400 pt-2">ERR ReferenceError: scroe is not defined (script.js:4)</div>
                <div className="text-slate-400 pt-1">Fix: rename "scroe" to "score" on line 4.</div>
              </div>
            </div>
          )}

          {tab === 'files' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-5 space-y-1.5">
                {FILE_TREE.map((file) => {
                  const active = file.path === selectedFile;
                  return (
                    <button
                      key={file.path}
                      type="button"
                      onClick={() => setSelectedFile(file.path)}
                      className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-left font-mono text-xs transition-colors cursor-pointer ${
                        active
                          ? 'bg-blue-50 dark:bg-blue-950/30 text-blue-800 dark:text-blue-300 font-semibold'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <FileCode2 className="w-4 h-4 shrink-0" />
                      <span>{file.path}</span>
                    </button>
                  );
                })}
              </div>
              <div className="md:col-span-7 p-6 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <p className="font-mono text-xs text-blue-700 dark:text-blue-400">{fileInfo.path}</p>
                <h4 className="text-base font-semibold text-slate-900 dark:text-slate-50 mt-1">
                  What this file does
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                  {fileInfo.role}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
