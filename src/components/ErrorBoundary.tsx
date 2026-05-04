import React, { Component } from 'react';
import { AlertTriangle, RefreshCw, Home, Bug } from 'lucide-react';
import { Button } from './ui/Button';
import { logError, addBreadcrumb } from '../utils/errorLogging';
interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
  resetKeys?: any[];
  componentName?: string;
}
interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
  errorCount: number;
}
export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
    errorInfo: null,
    errorCount: 0
  };
  public static getDerivedStateFromError(error: Error): Partial<State> {
    return {
      hasError: true,
      error
    };
  }
  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    this.setState(prev => ({
      error,
      errorInfo,
      errorCount: prev.errorCount + 1
    }));
    // Log to error monitoring services
    logError(error, {
      component: this.props.componentName || 'ErrorBoundary',
      action: 'component_crash',
      metadata: {
        componentStack: errorInfo.componentStack,
        errorCount: this.state.errorCount + 1
      }
    });
    // Add breadcrumb for debugging
    addBreadcrumb('Component Error', 'error', {
      component: this.props.componentName,
      errorMessage: error.message
    });
    // Call custom error handler if provided
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }
  }
  public componentDidUpdate(prevProps: Props) {
    // Reset error boundary when resetKeys change
    if (this.state.hasError && this.props.resetKeys && prevProps.resetKeys && !this.areResetKeysEqual(prevProps.resetKeys, this.props.resetKeys)) {
      this.handleReset();
    }
  }
  private areResetKeysEqual(a: any[], b: any[]): boolean {
    if (a.length !== b.length) return false;
    return a.every((key, index) => key === b[index]);
  }
  private handleReset = () => {
    addBreadcrumb('Error boundary reset', 'user_action');
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null
    });
  };
  private handleReload = () => {
    addBreadcrumb('Page reload', 'user_action');
    window.location.reload();
  };
  private handleGoHome = () => {
    addBreadcrumb('Navigate to home', 'user_action');
    window.location.href = '/';
  };
  private handleReportBug = () => {
    const {
      error,
      errorInfo
    } = this.state;
    const subject = encodeURIComponent('Bug Report: Application Error');
    const body = encodeURIComponent(`Error: ${error?.message}\n\nStack: ${error?.stack}\n\nComponent Stack: ${errorInfo?.componentStack}`);
    window.open(`mailto:support@opener.com?subject=${subject}&body=${body}`);
  };
  public render() {
    if (this.state.hasError) {
      // Show warning if error keeps happening
      const isRecurring = this.state.errorCount > 2;
      // Custom fallback UI
      if (this.props.fallback) {
        return this.props.fallback;
      }
      // Default error UI
      return <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-black flex items-center justify-center p-4">
          <div className="max-w-2xl w-full">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 md:p-12 border border-gray-200 dark:border-gray-700">
              {/* Icon */}
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center animate-pulse">
                  <AlertTriangle className="w-10 h-10 text-red-600 dark:text-red-400" />
                </div>
              </div>

              {/* Title */}
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-4">
                {isRecurring ? 'Persistent Error Detected' : 'Oops! Something went wrong'}
              </h1>

              {/* Description */}
              <p className="text-gray-600 dark:text-gray-300 text-center mb-8 text-lg">
                {isRecurring ? "This error keeps occurring. We've been notified and recommend reloading the page or going home." : "We're sorry for the inconvenience. The application encountered an unexpected error and we've been notified."}
              </p>

              {/* Recurring Error Warning */}
              {isRecurring && <div className="mb-8 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-900/50 rounded-lg">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-yellow-800 dark:text-yellow-200 mb-1">
                        Recurring Error
                      </p>
                      <p className="text-sm text-yellow-700 dark:text-yellow-300">
                        This error has occurred {this.state.errorCount} times.
                        Try reloading the page or clearing your browser cache.
                      </p>
                    </div>
                  </div>
                </div>}

              {/* Error Details (Development only) */}
              {process.env.NODE_ENV === 'development' && this.state.error && <div className="mb-8">
                  <details className="p-4 bg-gray-100 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
                    <summary className="cursor-pointer font-medium text-gray-900 dark:text-white mb-2">
                      Error Details (Development Only)
                    </summary>
                    <div className="mt-3 space-y-3">
                      <div>
                        <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                          Error Message:
                        </p>
                        <p className="text-sm font-mono text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 p-2 rounded">
                          {this.state.error.toString()}
                        </p>
                      </div>
                      {this.state.error.stack && <div>
                          <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                            Stack Trace:
                          </p>
                          <pre className="text-xs text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-950 p-2 rounded overflow-auto max-h-40">
                            {this.state.error.stack}
                          </pre>
                        </div>}
                      {this.state.errorInfo?.componentStack && <div>
                          <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                            Component Stack:
                          </p>
                          <pre className="text-xs text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-950 p-2 rounded overflow-auto max-h-40">
                            {this.state.errorInfo.componentStack}
                          </pre>
                        </div>}
                    </div>
                  </details>
                </div>}

              {/* Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                <Button onClick={this.handleReset} variant="primary" size="lg" fullWidth className="flex items-center justify-center gap-2">
                  <RefreshCw className="w-5 h-5" />
                  Try Again
                </Button>
                <Button onClick={this.handleReload} variant="secondary" size="lg" fullWidth className="flex items-center justify-center gap-2">
                  <RefreshCw className="w-5 h-5" />
                  Reload Page
                </Button>
                <Button onClick={this.handleGoHome} variant="outline" size="lg" fullWidth className="flex items-center justify-center gap-2">
                  <Home className="w-5 h-5" />
                  Go Home
                </Button>
                <Button onClick={this.handleReportBug} variant="outline" size="lg" fullWidth className="flex items-center justify-center gap-2">
                  <Bug className="w-5 h-5" />
                  Report Bug
                </Button>
              </div>

              {/* Support Link */}
              <div className="text-center">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  If this problem persists, please{' '}
                  <a href="mailto:support@opener.com" className="text-indigo-600 dark:text-indigo-400 hover:underline font-medium">
                    contact support
                  </a>
                </p>
              </div>

              {/* Error ID (for support reference) */}
              {process.env.NODE_ENV === 'production' && <div className="mt-4 text-center">
                  <p className="text-xs text-gray-400 dark:text-gray-500">
                    Error ID: {Date.now().toString(36)}
                  </p>
                </div>}
            </div>
          </div>
        </div>;
    }
    return this.props.children;
  }
}
// Higher-order component for wrapping components with error boundary
export function withErrorBoundary<P extends object>(Component: ComponentType<P>, errorBoundaryProps?: Omit<Props, 'children'>) {
  const WrappedComponent = (props: P) => <ErrorBoundary {...errorBoundaryProps}>
      <Component {...props} />
    </ErrorBoundary>;
  WrappedComponent.displayName = `withErrorBoundary(${Component.displayName || Component.name})`;
  return WrappedComponent;
}