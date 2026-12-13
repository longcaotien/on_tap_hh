import { useState } from "react";
import { essays, type Essay } from "../data";
import { useProgress } from "../lib/progress";
import { RichText } from "../lib/RichText";

function EssayCard({ e }: { e: Essay }) {
  const { data, answerEssay } = useProgress();
  const [val, setVal] = useState("");
  const [shown, setShown] = useState(0);
  const [msg, setMsg] = useState<null | { ok: boolean; text: string }>(null);
  const done = data.essay[e.id];

  const check = () => {
    const n = parseFloat(val.replace(",", "."));
    if (Number.isNaN(n)) {
      setMsg({ ok: false, text: "Hãy nhập một số, ví dụ 2,4" });
      return;
    }
    const ok = Math.abs(n - e.answer) <= e.tolerance;
    answerEssay(e.id, ok);
    setMsg({ ok, text: ok ? `🎉 Chính xác! ${e.unit} ≈ ${String(e.answer).replace(".", ",")}` : `Chưa đúng. Hãy xem lại lời giải từng bước bên dưới.` });
    if (!ok) setShown((s) => Math.max(s, 1));
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-xl shadow-teal-900/5 sm:p-7">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="rounded-xl bg-gradient-to-r from-rose-500 to-orange-500 px-3 py-1 text-sm font-bold text-white">{e.title}</span>
        {done !== undefined && (
          <span className={`rounded-full px-3 py-1 text-xs font-bold ${done ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>
            {done ? "✓ Đã làm đúng" : "✗ Làm chưa đúng"}
          </span>
        )}
      </div>
      <div className="text-[17px] leading-relaxed text-slate-800">
        <RichText text={e.q} />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl bg-slate-50 p-3">
        <label className="text-sm font-bold text-slate-600">Đáp số của bạn: {e.unit} =</label>
        <input
          value={val}
          onChange={(ev) => setVal(ev.target.value)}
          onKeyDown={(ev) => ev.key === "Enter" && check()}
          inputMode="decimal"
          placeholder="vd: 7,0"
          className="w-28 rounded-xl border-2 border-slate-200 px-3 py-2 text-center font-bold outline-none focus:border-teal-500"
        />
        <button onClick={check} className="rounded-xl bg-teal-600 px-4 py-2 font-bold text-white hover:bg-teal-700">
          Kiểm tra
        </button>
        <button onClick={() => setShown(e.steps.length)} className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 font-semibold text-amber-700 hover:bg-amber-100">
          👁 Xem đáp án &amp; lời giải
        </button>
      </div>
      {msg && <div className={`pop-in mt-3 rounded-xl px-4 py-2 font-semibold ${msg.ok ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"}`}>{msg.text}</div>}

      {e.note && <div className="mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-2 text-sm text-sky-800">ℹ️ {e.note}</div>}

      {shown > 0 && (
        <div className="mt-4 space-y-3">
          {e.steps.slice(0, shown).map((s, i) => (
            <div key={i} className="pop-in rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-yellow-50 p-4 leading-relaxed text-slate-700">
              <RichText text={s} />
            </div>
          ))}
          {shown < e.steps.length && (
            <button onClick={() => setShown((s) => s + 1)} className="rounded-xl bg-amber-500 px-4 py-2 font-bold text-white hover:bg-amber-600">
              Hiện bước tiếp theo ({shown}/{e.steps.length}) →
            </button>
          )}
        </div>
      )}
      {shown === 0 && (
        <button onClick={() => setShown(1)} className="mt-3 text-sm font-semibold text-teal-700 underline">
          Gợi ý: hiện từng bước giải
        </button>
      )}
    </div>
  );
}

export function EssayView() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-teal-200 bg-teal-50 p-4 text-sm text-teal-900">
        <b>Phần III – Tự luận (Câu 1, 0,5 điểm):</b> Dung dịch acid + dung dịch base. Xác định pH dung dịch thu được.
        <div className="mt-1 text-teal-700">
          <RichText text={String.raw`Phương pháp: tính $n_{H^+}$ và $n_{OH^-}$ → viết {{H+ + OH- -> H2O}} → xác định chất dư → tính nồng độ → $pH=-\lg[H^+]$ (hoặc $pH=14-pOH$).`} />
        </div>
      </div>
      {essays.map((e) => (
        <EssayCard key={e.id} e={e} />
      ))}
    </div>
  );
}
