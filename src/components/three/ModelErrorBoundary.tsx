"use client";

import React, { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ModelErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    if (process.env.NODE_ENV === "development") {
      console.warn("3D Scene fallback triggered:", error.message, errorInfo);
    }
  }

  public render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="flex h-full w-full items-center justify-center border border-hairline bg-charcoal/40 p-6 text-center">
            <div className="space-y-2">
              <p className="font-mono text-xs tracking-[0.2em] text-copper uppercase">
                3D Viewport Standby
              </p>
              <p className="text-xs text-ivory-muted">
                WebGL context unavailable on this device.
              </p>
            </div>
          </div>
        )
      );
    }

    return this.props.children;
  }
}
