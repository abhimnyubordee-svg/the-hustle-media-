import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application error caught by ErrorBoundary:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#050505] px-6 text-center text-white">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#FF6B00] uppercase">
            THE HUSTLE MEDIA
          </p>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight">
            Something went wrong
          </h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#A3A3A3]">
            Please refresh the page to continue browsing.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-lg bg-[#FF6B00] px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#FF7E24] cursor-pointer"
          >
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
