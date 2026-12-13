import { useSyncExternalStore } from "react";

/**
 * Chế độ "tự chuyển câu": trả lời xong thì tự sang câu kế tiếp.
 * Đúng → chuyển nhanh, Sai → chậm hơn một chút để kịp đọc đáp án.
 */
export const AUTO_DELAY = { correct: 900, wrong: 2800 } as const;

const KEY = "hoa11-autonext";

let enabled = (() => {
  try {
    return localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
})();

const listeners = new Set<() => void>();

function subscribe(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

export function setAutoNext(v: boolean) {
  enabled = v;
  try {
    localStorage.setItem(KEY, v ? "1" : "0");
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l());
}

export function useAutoNext() {
  const value = useSyncExternalStore(
    subscribe,
    () => enabled,
    () => false
  );
  return [value, setAutoNext] as const;
}
