"use client";
import React from "react";

export interface QuantumErrorBoundaryProps {
  children: React.ReactNode;
  fallbackTitle?: string;
  onReset?: () => void;
}

interface QuantumErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class QuantumErrorBoundary extends React.Component<
  QuantumErrorBoundaryProps,
  QuantumErrorBoundaryState
> {
  constructor(props: QuantumErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
  }

  static getDerivedStateFromError(error: Error): QuantumErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || "An unexpected rendering error occurred.",
    };
  }

  handleReset = () => {
    this.setState({ hasError: false, errorMessage: "" });
    this.props.onReset?.();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="rounded-xl border border-rose-500/40 bg-slate-950/95 p-6 text-slate-100 shadow-lg"
        >
          <h2 className="text-base font-semibold text-rose-300">
            {this.props.fallbackTitle ?? "Something went wrong"}
          </h2>
          <p className="mt-2 font-mono text-xs text-slate-300">{this.state.errorMessage}</p>
          <button
            type="button"
            onClick={this.handleReset}
            className="mt-4 rounded-lg border border-sky-400/50 bg-sky-500/20 px-4 py-2 text-xs font-medium text-sky-200 transition hover:bg-sky-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            Recover view
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
