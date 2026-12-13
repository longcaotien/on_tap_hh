/**
 * Thanh chuyển câu.
 * Trên điện thoại: dính ở đáy màn hình (ngay trên thanh điều hướng) để luôn bấm được.
 * Trên máy tính/tablet: nằm trong dòng chảy bình thường.
 */
export function Pager({
  pos,
  total,
  onPrev,
  onNext,
  accent = "teal",
}: {
  pos: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  accent?: "teal" | "indigo";
}) {
  const grad =
    accent === "indigo"
      ? "from-indigo-600 to-violet-600 shadow-indigo-600/30"
      : "from-teal-600 to-cyan-600 shadow-teal-600/30";

  return (
    <div className="sticky bottom-[calc(4.25rem+env(safe-area-inset-bottom))] z-30 mt-5 sm:static sm:bottom-auto">
      <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white/95 p-2 shadow-lg backdrop-blur sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none">
        <button
          onClick={onPrev}
          disabled={pos === 0}
          className="flex flex-1 items-center justify-center gap-1 rounded-xl border-2 border-slate-200 bg-white px-3 py-2.5 font-bold text-slate-700 transition hover:border-teal-400 active:scale-[0.98] disabled:opacity-40 sm:flex-none sm:rounded-2xl sm:px-5 sm:py-3"
        >
          <span aria-hidden>←</span>
          <span className="sm:hidden">Trước</span>
          <span className="hidden sm:inline">Câu trước</span>
        </button>

        <div className="shrink-0 text-center">
          <div className="text-sm font-extrabold text-slate-700">
            {pos + 1}
            <span className="font-semibold text-slate-400"> / {total}</span>
          </div>
          <div className="mx-auto mt-1 h-1 w-16 overflow-hidden rounded-full bg-slate-200 sm:hidden">
            <div className="h-full rounded-full bg-teal-500 transition-all" style={{ width: `${((pos + 1) / total) * 100}%` }} />
          </div>
        </div>

        <button
          onClick={onNext}
          disabled={pos === total - 1}
          className={`flex flex-1 items-center justify-center gap-1 rounded-xl bg-gradient-to-r px-3 py-2.5 font-bold text-white shadow-lg transition hover:brightness-110 active:scale-[0.98] disabled:opacity-40 sm:flex-none sm:rounded-2xl sm:px-5 sm:py-3 ${grad}`}
        >
          <span className="sm:hidden">Tiếp</span>
          <span className="hidden sm:inline">Câu tiếp</span>
          <span aria-hidden>→</span>
        </button>
      </div>
    </div>
  );
}
