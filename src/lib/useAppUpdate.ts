import { useEffect, useState } from "react";

/**
 * Phát hiện bản cập nhật mới của trang.
 *
 * Toàn bộ site được build thành 1 file index.html (vite-plugin-singlefile) nên
 * "bản cập nhật" = index.html trên máy chủ thay đổi. Ta tải lại index.html
 * (cache-busting) theo chu kì, so sánh với bản đang chạy:
 *  1. Trình duyệt báo index.html đã thay đổi (ETag/Last-Modified khác) → có bản mới.
 *  2. Hoặc chữ ký nội dung (số bản dựng trong <meta name="app-build">) khác nhau.
 * Khi phát hiện: gọi callback để làm mới trang (tự động, có đếm ngược).
 *
 * Không dùng URL.createObjectURL/SW nên chạy được cả trên GitHub Pages.
 */

const META = 'meta[name="app-build"]';
const POLL_MS = 60_000;
const FIRST_CHECK_MS = 3_000;

function currentSignature(): string | null {
  const el = document.querySelector(META);
  return el?.getAttribute("content") ?? null;
}

export interface UpdateState {
  available: boolean;
  /** giây còn lại trước khi tự tải lại (null: đang chờ người dùng bấm) */
  secondsLeft: number | null;
  reloadNow: () => void;
  postpone: () => void;
}

export function useAppUpdate(autoReloadSeconds = 6): UpdateState {
  const [available, setAvailable] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [dismissed, setDismissed] = useState(false);

  // Dò bản mới
  useEffect(() => {
    if (import.meta.env.DEV) return;
    let stopped = false;
    let etag: string | null = null;
    let lastModified: string | null = null;

    const check = async () => {
      if (stopped) return;
      try {
        const res = await fetch(`${location.pathname}?v=${Date.now()}`, {
          cache: "no-store",
          headers: { "cache-control": "no-cache", pragma: "no-cache" },
        });
        if (!res.ok) return;
        const nextEtag = res.headers.get("etag");
        const nextModified = res.headers.get("last-modified");
        const changed =
          (etag !== null && nextEtag !== null && nextEtag !== etag) ||
          (lastModified !== null && nextModified !== null && nextModified !== lastModified);
        etag = nextEtag;
        lastModified = nextModified;
        if (changed) {
          setAvailable(true);
          return;
        }
        const html = await res.text();
        const remote =
          html.match(/<meta[^>]+name=["']app-build["'][^>]*content=["']([^"']+)["']/i)?.[1] ?? null;
        const mine = currentSignature();
        if (remote && mine && remote !== mine) setAvailable(true);
      } catch {
        /* mất mạng → bỏ qua lần này */
      }
    };

    const first = window.setTimeout(check, FIRST_CHECK_MS);
    const timer = window.setInterval(check, POLL_MS);
    const onVisible = () => document.visibilityState === "visible" && check();
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("online", check);
    return () => {
      stopped = true;
      clearTimeout(first);
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("online", check);
    };
  }, []);

  // Đếm ngược rồi tự làm mới trang
  useEffect(() => {
    if (!available || dismissed) {
      setCountdown(null);
      return;
    }
    setCountdown(autoReloadSeconds);
    const id = window.setInterval(() => {
      setCountdown((s) => {
        if (s === null) return s;
        if (s <= 1) {
          window.clearInterval(id);
          hardReload();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [available, dismissed, autoReloadSeconds]);

  return {
    available,
    secondsLeft: countdown,
    reloadNow: () => hardReload(),
    postpone: () => setDismissed(true),
  };
}

/** Tải lại trang, bỏ qua cache của trình duyệt */
export function hardReload() {
  if (typeof window !== "undefined" && window.__APP_RELOAD__) {
    window.__APP_RELOAD__();
    return;
  }
  try {
    const url = new URL(location.href);
    url.searchParams.set("v", String(Date.now()));
    location.replace(url.toString());
  } catch {
    location.reload();
  }
}
