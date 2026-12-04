"use client";

import { Component, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Error caught by boundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-screen w-screen items-center justify-center bg-dusk text-petal">
          <div className="text-center">
            <p className="font-display text-2xl">Something went wrong</p>
            <p className="mt-2 font-mono text-sm text-petal/60">Please refresh the page</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-6 rounded-full border border-petal/25 bg-white/5 px-6 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-petal transition hover:border-petal/50 hover:bg-white/10"
            >
              Refresh
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
