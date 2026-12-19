import React from "react";

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error("Application render error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#F2F7F6] px-4 text-[#0A2128]">
          <div className="max-w-md rounded-2xl border border-[#0A2128]/10 bg-white p-8 text-center shadow-card">
            <h1 className="text-xl font-semibold">Unable to display this page</h1>
            <p className="mt-2 text-sm text-[#38535B]">
              A temporary loading error occurred. Please reload the page to try again.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="btn-primary text-xs"
              >
                Reload Page
              </button>
              <a href="/" className="btn-secondary text-xs">
                Go to Home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
