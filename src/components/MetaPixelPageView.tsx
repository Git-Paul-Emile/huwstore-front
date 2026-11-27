import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

declare global {
  interface Window {
    fbq?: (command: string, event: string) => void;
  }
}

/**
 * React Router changes pages without reloading the document, so the Meta pixel
 * needs an explicit PageView for each route visited inside the app. The ref
 * prevents React StrictMode's development effect replay from counting a view
 * twice.
 */
export default function MetaPixelPageView() {
  const { pathname } = useLocation();
  const lastTrackedPath = useRef<string | null>(null);

  useEffect(() => {
    if (lastTrackedPath.current === pathname) return;
    lastTrackedPath.current = pathname;
    window.fbq?.("track", "PageView");
  }, [pathname]);

  return null;
}
