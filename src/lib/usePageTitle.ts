import { useEffect } from "react";

/**
 * Sets document.title cleanly for the active route and language.
 */
export function usePageTitle(title: string): void {
  useEffect(() => {
    document.title = `${title} · Tomo`;
  }, [title]);
}
