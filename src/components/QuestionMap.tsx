import { useEffect, useRef, useState } from "react";

export type MapStatus = "idle" | "ok" | "bad" | "part";

export interface MapItem {
  id: number;
  status: MapStatus;
  /** Nhãn nhỏ ở góc ô (vd: kí hiệu nguyên tố) */
  sub?: string;
}

interface Props {
  items: MapItem[];
  current: number;
  onSelect: (index: number) => void;
  accent?: "teal" | "indigo";
  title?: string;
  stats?: { ok: number; bad: number; left: number };
  /** đơn vị hiển thị trong tiêu đề, vd "câu" */
  unit?: string;
}

const PREF = "hoa11-qmap-open";

function initialOpen() {
  try {
    const v = localStorage.getItem(PREF);
    if (v === "1") return true;
    if (v === "0") return false;
  } catch {
    /* ignore */
  }
  if (typeof window === "undefined") return true;
  return window.matchMedia("(min-width: 1024px)").matches;
}

/**
 * Bảng chọn câu (kiểu bảng tuần hoàn) có nút đóng/mở.
 * - Ghi nhớ trạng thái đóng/mở trong localStorage.
 * - Mặc định mở trên máy tính, thu gọn trên điện thoại để tiết kiệm chỗ.
 */
export function QuestionMap({ items, current, onSelect, accent = "teal", title = "Bảng câu hỏi", stats, unit = "câu" }: Props) {
  const [open, setOpen] = useState(initialOpen);
  const listRef = useRef<HTMLDivElement>(null);

  const cur = items[current];
  const ok = stats?.ok ?? items.filter((i) => i.status === "ok").length;
  const bad = stats?.bad ?? items.filter((i) => i.status === "bad").length;
  const part = items.filter((i) => i.status === "part").length;
  const done = ok + bad + part;
  const pct = items.length ? Math.round((done / items.length) * 100) : 0;

  const ring = accent === "indigo" ? "ring-indigo-500" : "ring-teal-500";
  const bar = accent === "indigo" ? "from-indigo-500 to-violet-500" : "from-teal-500 to-cyan-500";

  const toggle = () => {
    setOpen((o) => {
      const next = !o;
      try {
        localStorage.setItem(PREF, next ? "1" : "0");
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  // Khi mở bảng hoặc đổi câu: chỉ cuộn trong khung bảng (không làm nhảy cả trang)
  useEffect(() => {
    if (!open) return;
    const box = listRef.current;
    const el = box?.querySelector<HTMLElement>(`[data-idx="${current}"]`);
    if (!box || !el) return;
    const b = box.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    if (r.top < b.top + 6) box.scrollTop += r.top - b.top - 6;
    else if (r.bottom > b.bottom - 6) box.scrollTop += r.bottom - b.bottom + 6;
  }, [current, open]);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white/90 shadow-sm backdrop-blur">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        className="flex w-full items-center gap-2 px-3 py-2.5 text-left transition hover:bg-slate-50 sm:px-4"
      >
        <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-base ${accent === "indigo" ? "bg-indigo-100 text-indigo-700" : "bg-teal-100 text-teal-700"}`}>▦</span>
        <span className="min-w-0 flex-1">
          <span className="flex items-baseline gap-1.5">
            <span className="truncate text-sm font-extrabold text-slate-800">{title}</span>
            <span className="shrink-0 text-xs font-semibold text-slate-500">
              {current + 1}/{items.length}
            </span>
          </span>
          <span className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] font-semibold text-slate-500 sm:text-[11px]">
            <span className="inline-flex items-center gap-1">
              <i className="inline-block h-2 w-2 rounded-full bg-emerald-500" /> Đúng {ok}
            </span>
            <span className="inline-flex items-center gap-1">
              <i className="inline-block h-2 w-2 rounded-full bg-rose-500" /> Sai {bad}
            </span>
            <span className="inline-flex items-center gap-1">
              <i className="inline-block h-2 w-2 rounded-full bg-slate-300" /> Còn {items.length - done}
            </span>
          </span>
        </span>
        <span className="hidden w-24 shrink-0 sm:block">
          <span className="block h-1.5 overflow-hidden rounded-full bg-slate-200">
            <span className={`block h-full rounded-full bg-gradient-to-r ${bar} transition-all duration-500`} style={{ width: `${pct}%` }} />
          </span>
        </span>
        <span className="flex shrink-0 items-center gap-1 rounded-xl border border-slate-200 bg-white px-2 py-1 text-xs font-bold text-slate-600">
          <span className="hidden sm:inline">{open ? "Thu gọn" : "Mở rộng"}</span>
          <svg viewBox="0 0 24 24" className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </span>
      </button>

      <div className={`grid transition-all duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden">
          <div ref={listRef} className="map-scroll max-h-[min(46vh,360px)] overflow-y-auto border-t border-slate-100 px-2.5 py-2.5 sm:px-3">
            <div className="grid grid-cols-[repeat(auto-fill,minmax(2.35rem,1fr))] gap-1.5 sm:grid-cols-[repeat(auto-fill,minmax(2.75rem,1fr))] sm:gap-2">
              {items.map((it, i) => {
                const base =
                  it.status === "ok"
                    ? "border-emerald-500 bg-emerald-500 text-white"
                    : it.status === "bad"
                    ? "border-rose-500 bg-rose-500 text-white"
                    : it.status === "part"
                    ? "border-amber-400 bg-amber-100 text-amber-800"
                    : "border-slate-200 bg-slate-50 text-slate-600 hover:border-teal-400 hover:bg-teal-50";
                return (
                  <button
                    key={`${it.id}-${i}`}
                    data-idx={i}
                    onClick={() => onSelect(i)}
                    title={`${unit === "câu" ? "Câu" : "Ý"} ${it.id}`}
                    aria-current={i === current ? "true" : undefined}
                    className={`relative flex h-10 items-center justify-center rounded-lg border-2 text-sm font-extrabold transition active:scale-95 sm:h-12 ${base} ${
                      i === current ? `scale-105 ring-2 ring-offset-1 ${ring}` : ""
                    }`}
                  >
                    {it.sub && <span className="absolute right-1 top-0.5 text-[8px] font-semibold leading-none opacity-70">{it.sub}</span>}
                    <span className="mt-0.5">{it.id}</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-2 flex items-center justify-between gap-2 px-0.5 text-[11px] font-semibold text-slate-500 sm:hidden">
              <span className="inline-flex items-center gap-1">
                <i className="inline-block h-2 w-2 rounded-full bg-emerald-500" /> Đúng {ok}
                <i className="ml-2 inline-block h-2 w-2 rounded-full bg-rose-500" /> Sai {bad}
                <i className="ml-2 inline-block h-2 w-2 rounded-full bg-slate-300" /> Còn {items.length - done}
              </span>
              <span>{cur ? `Đang ở ${unit} ${cur.id}` : ""}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
