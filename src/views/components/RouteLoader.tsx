"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const MIN_VISIBLE_MS = 280;
const FAILSAFE_TIMEOUT_MS = 6000;

export function RouteLoader() {
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);
  const loadingRef = useRef(false);
  const startedAtRef = useRef<number>(0);
  const clearTimerRef = useRef<number | null>(null);
  const failsafeRef = useRef<number | null>(null);

  const showLoader = () => {
    clearTimers();
    loadingRef.current = true;
    startedAtRef.current = Date.now();
    setLoading(true);
    failsafeRef.current = window.setTimeout(() => {
      loadingRef.current = false;
      setLoading(false);
    }, FAILSAFE_TIMEOUT_MS);
  };

  const clearTimers = () => {
    if (clearTimerRef.current !== null) {
      window.clearTimeout(clearTimerRef.current);
      clearTimerRef.current = null;
    }
    if (failsafeRef.current !== null) {
      window.clearTimeout(failsafeRef.current);
      failsafeRef.current = null;
    }
  };

  useEffect(() => {
    if (!loadingRef.current) return;
    const elapsed = Date.now() - startedAtRef.current;
    const remaining = Math.max(0, MIN_VISIBLE_MS - elapsed);

    clearTimers();
    clearTimerRef.current = window.setTimeout(() => {
      loadingRef.current = false;
      setLoading(false);
    }, remaining);

    return clearTimers;
  }, [pathname]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as Element | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref || rawHref.startsWith("#")) return;

      let nextUrl: URL;
      try {
        nextUrl = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (nextUrl.origin !== window.location.origin) return;
      // Same-pathname links (including hash jumps like /#harga) do not trigger a page change.
      if (nextUrl.pathname === window.location.pathname) return;

      showLoader();
    };

    const handlePopState = () => {
      showLoader();
    };

    document.addEventListener("click", handleClick, true);
    window.addEventListener("popstate", handlePopState);
    return () => {
      document.removeEventListener("click", handleClick, true);
      window.removeEventListener("popstate", handlePopState);
      clearTimers();
    };
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-hidden={!loading}
      className={`pointer-events-none fixed inset-0 z-[70] flex items-center justify-center bg-canvas/55 transition-opacity duration-200 ease-out ${
        loading ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-divider bg-canvas shadow-[0_8px_24px_rgba(20,25,23,0.08)]">
        <span
          aria-hidden="true"
          className="h-6 w-6 animate-spin rounded-full border-[2.5px] border-primary-soft border-t-primary"
        />
      </div>
      {loading ? <span className="sr-only">Memuat halaman...</span> : null}
    </div>
  );
}
