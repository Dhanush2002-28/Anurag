import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // Could log to external service; keep local-only
    console.error("ErrorBoundary caught", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-6 bg-red-50 rounded-lg text-center">
          <h3 className="text-lg font-bold">Something exploded.</h3>
          <p className="mt-2 text-sm">The game seems broken. Try reloading.</p>
          <div className="mt-4">
            <button
              className="px-4 py-2 bg-red-600 text-white rounded"
              onClick={() => location.reload()}
            >
              Reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
