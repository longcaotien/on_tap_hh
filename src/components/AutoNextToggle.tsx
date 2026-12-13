import { useAutoNext } from "../lib/autoNext";

export function AutoNextToggle({ accent = "teal", className = "" }: { accent?: "teal" | "indigo"; className?: string }) {
  const [on, setOn] = useAutoNext();
  const knobOn = accent === "indigo" ? "bg-indigo-600" : "bg-teal-600";
  const textOn = accent === "indigo" ? "text-indigo-700" : "text-teal-700";
  const borderOn = accent === "indigo" ? "border-indigo-300 bg-indigo-50" : "border-teal-300 bg-teal-50";
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => setOn(!on)}
      title="Tự chuyển câu: đúng chuyển nhanh, sai chậm hơn"
      className={`flex items-center gap-2 rounded-xl border px-2.5 py-1.5 text-[13px] font-bold transition active:scale-95 ${
        on ? `${borderOn} ${textOn}` : "border-slate-200 bg-white text-slate-500 hover:border-slate-300"
      } ${className}`}
    >
      <span>⏭ Tự chuyển câu</span>
      <span className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${on ? knobOn : "bg-slate-300"}`}>
        <span className={`absolute h-4 w-4 rounded-full bg-white shadow transition-all ${on ? "left-[1.1rem]" : "left-0.5"}`} />
      </span>
    </button>
  );
}
