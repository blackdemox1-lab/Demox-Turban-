import React from 'react';
import { RefreshCw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen ambient-canvas flex items-center justify-center p-6">
          <div className="glass-modal max-w-md w-full rounded-3xl p-8 text-center">
            <h1 className="text-xl font-semibold text-slate-900 dark:text-white">
              Something went wrong
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              The interface hit an unexpected issue. Reload to restore your workspace safely.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0071E3] hover:bg-[#0062C4] rounded-full transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              Reload workspace
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
