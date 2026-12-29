import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected rendering error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Millo UI ErrorBoundary caught an error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#F8F4EC] px-6 text-[#22201C]">
          <div className="max-w-md border border-[#DDD4C4] bg-[#FCFBF8] p-8 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F5137]">
              Millo · Display Error
            </p>
            <h1 className="mt-3 font-serif text-3xl text-[#1C3126]">
              Something interrupted the page
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#5C564D]">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 cursor-pointer bg-[#1C3126] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F8F4EC]"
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
