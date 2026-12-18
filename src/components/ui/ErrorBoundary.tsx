import { Component, type ErrorInfo, type ReactNode } from 'react';
import { BUSINESS_CONFIG } from '@/src/config/business';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Application ErrorBoundary caught an error:', error, info);
  }

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#fdf5f8] text-[#3d1047] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border-2 border-[#f5bccb] p-8 text-center space-y-4 shadow-sm">
            <p className="font-script text-4xl text-[#c80d62]">One moment</p>
            <h1 className="font-editorial text-3xl font-semibold text-[#3d1047]">
              Something went wrong at {BUSINESS_CONFIG.officialName}
            </h1>
            <p className="text-sm text-[#5e2b66]">
              Please refresh the page to continue browsing or submitting your review.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#c80d62] text-white text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#9e084c] transition-colors cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
