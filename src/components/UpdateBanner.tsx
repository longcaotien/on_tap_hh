/** Thông báo "có bản cập nhật mới" – tự tải lại trang sau vài giây, hoặc bấm để tải lại ngay. */
export function UpdateBanner({
  secondsLeft,
  onReload,
  onPostpone,
}: {
  secondsLeft: number | null;
  onReload: () => void;
  onPostpone: () => void;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="pop-in fixed inset-x-2 top-[calc(0.5rem+env(safe-area-inset-top))] z-50 mx-auto flex max-w-md items-center gap-3 rounded-2xl border border-teal-300 bg-white/95 px-3 py-2.5 shadow-xl shadow-teal-900/15 backdrop-blur sm:inset-x-auto sm:right-4 sm:left-auto sm:top-20"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-lg">🚀</span>
      <div className="min-w-0 flex-1">
        <div className="text-[13px] font-extrabold text-slate-800">Đã có bản cập nhật mới</div>
        <div className="text-[11px] font-medium text-slate-500">
          {secondsLeft === null
            ? "Bấm để tải lại và dùng bản mới nhất."
            : `Tự tải lại sau ${secondsLeft}s để dùng bản mới nhất…`}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-1">
        <button onClick={onReload} className="rounded-xl bg-teal-600 px-3 py-1.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-teal-700 active:scale-95">
          Tải lại
        </button>
        <button onClick={onPostpone} aria-label="Để sau" title="Để sau" className="rounded-xl px-2 py-1.5 text-xs font-bold text-slate-400 transition hover:bg-slate-100 hover:text-slate-600">
          ✕
        </button>
      </div>
    </div>
  );
}
