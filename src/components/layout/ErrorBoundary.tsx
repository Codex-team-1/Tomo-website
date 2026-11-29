import { Component, type ErrorInfo, type ReactNode } from "react";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui";
import i18n from "@/i18n";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * Top-level error boundary preventing white-screen crashes on runtime or lazy-chunk errors.
 */
export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Deliberately avoid noisy client console logs in production builds
  }

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const lang = i18n.language;
    const copy =
      lang === "ar"
        ? {
            title: "حدث خطأ غير متوقع",
            body: "يرجى تحديث الصفحة للمتابعة.",
            cta: "تحديث الصفحة",
          }
        : lang === "en"
          ? {
              title: "Something went wrong",
              body: "Please reload the page to continue.",
              cta: "Reload page",
            }
          : {
              title: "Une erreur est survenue",
              body: "Veuillez actualiser la page pour continuer.",
              cta: "Actualiser",
            };

    return (
      <div className="flex min-h-screen items-center justify-center bg-bg px-6 text-center text-primary">
        <div className="max-w-md space-y-4 rounded-sheet border border-border bg-surface p-8 shadow-cocoa-md">
          <h1 className="font-display text-h2-mobile font-semibold text-primary">
            {copy.title}
          </h1>
          <p className="text-body-m text-secondary">{copy.body}</p>
          <Button onClick={this.handleReload} size="default">
            <RefreshCw className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>{copy.cta}</span>
          </Button>
        </div>
      </div>
    );
  }
}
