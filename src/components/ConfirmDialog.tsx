import { useEffect } from "react";

/** Hộp thoại xác nhận nhỏ gọn, thay cho window.confirm (đẹp hơn trên điện thoại). */
export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = "Xoá và làm lại",
  cancelLabel = "Huỷ",
  onConfirm,
  onCancel,
  accent = "rose",
}: {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  accent?: "rose" | "teal" | "indigo";
}) {
  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
      // Đang đứng trên một nút → để nút đó tự xử lý (Enter trên "Huỷ" phải là huỷ, không phải xoá)
      if (e.key === "Enter" && !(e.target instanceof HTMLButtonElement)) onConfirm();
    };
    window.addEventListener("keydown", h);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", h);
      document.body.style.overflow = prev;
    };
  }, [open, onCancel, onConfirm]);

  if (!open) return null;
  const btn = accent === "teal" ? "bg-teal-600 hover:bg-teal-700" : accent === "indigo" ? "bg-indigo-600 hover:bg-indigo-700" : "bg-rose-600 hover:bg-rose-700";

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-900/40 p-3 backdrop-blur-sm sm:items-center" onClick={onCancel} role="presentation">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className="pop-in w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl sm:p-5"
      >
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-xl">⚠️</span>
          <div className="min-w-0 flex-1">
            <h3 className="text-[15px] font-extrabold text-slate-800">{title}</h3>
            <p className="mt-0.5 text-[13px] leading-relaxed text-slate-600">{message}</p>
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          <button onClick={onCancel} className="flex-1 rounded-xl border-2 border-slate-200 bg-white px-3 py-2.5 text-sm font-bold text-slate-600 transition hover:border-slate-300 active:scale-[0.98]">
            {cancelLabel}
          </button>
          <button onClick={onConfirm} className={`flex-1 rounded-xl px-3 py-2.5 text-sm font-extrabold text-white shadow transition active:scale-[0.98] ${btn}`}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
