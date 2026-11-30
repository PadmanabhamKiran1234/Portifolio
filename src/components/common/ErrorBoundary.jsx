import { Component } from 'react';

/**
 * Catches render/runtime errors inside a subtree and shows a designed
 * fallback instead of a blank page. Crucial for the 3D layers: a WebGL or
 * asset failure must never take the portfolio down with it.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message ?? 'Unexpected error' };
  }

  componentDidCatch(error, info) {
    // Keep the signal visible in dev without spamming production consoles.
    if (import.meta.env.DEV) {
      console.warn('[ErrorBoundary]', this.props.name ?? 'unnamed', error, info);
    }
  }

  handleReset = () => this.setState({ hasError: false, message: '' });

  render() {
    if (this.state.hasError) {
      const { fallback } = this.props;
      if (typeof fallback === 'function') {
        return fallback(this.handleReset);
      }
      return (
        <div
          role="alert"
          className="flex h-full min-h-[220px] w-full flex-col items-center justify-center gap-3 rounded-2xl border border-white/8 bg-ink-2/70 px-6 py-10 text-center"
        >
          <span className="eyebrow">Visual layer paused</span>
          <p className="max-w-sm text-sm text-muted">
            The interactive scene could not start on this device. Everything else on the page
            still works.
          </p>
          <button
            type="button"
            onClick={this.handleReset}
            className="mt-1 rounded-full border border-white/12 px-4 py-2 text-xs font-medium text-fg transition hover:border-cyan/60 hover:text-cyan"
          >
            Retry scene
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
