import { mcqList, tfList, topicIds, topics } from "../data";
import { useProgress } from "../lib/progress";

export type View = "home" | "mcq" | "tf" | "review";

export function HexDecor({ className = "" }: { className?: string }) {
  const hex = (cx: number, cy: number, r: number) =>
    Array.from({ length: 6 }, (_, k) => `${cx + r * Math.cos((Math.PI / 3) * k + Math.PI / 6)},${cy + r * Math.sin((Math.PI / 3) * k + Math.PI / 6)}`).join(" ");
  return (
    <svg viewBox="0 0 400 300" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <polygon points={hex(120, 120, 48)} />
      <polygon points={hex(120 + 83, 120 + 48, 48)} />
      <polygon points={hex(120 + 83, 120 - 48 + 0, 48)} opacity="0.5" />
      <polygon points={hex(120 + 166, 120, 48)} opacity="0.7" />
      <polygon points={hex(120 + 83, 120 + 144, 48)} opacity="0.5" />
      <line x1="120" y1="72" x2="120" y2="30" />
      <circle cx="120" cy="22" r="9" fill="currentColor" stroke="none" />
      <line x1="203" y1="168" x2="203" y2="212" />
      <circle cx="203" cy="224" r="10" fill="currentColor" stroke="none" opacity="0.8" />
      <line x1="286" y1="72" x2="330" y2="50" />
      <circle cx="340" cy="45" r="8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function Ring({ pct }: { pct: number }) {
  const R = 52;
  const C = 2 * Math.PI * R;
  return (
    <svg viewBox="0 0 130 130" className="h-24 w-24 -rotate-90 sm:h-32 sm:w-32">
      <circle cx="65" cy="65" r={R} fill="none" stroke="rgba(255,255,255,.18)" strokeWidth="12" />
      <circle cx="65" cy="65" r={R} fill="none" stroke="url(#rg)" strokeWidth="12" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - pct / 100)} className="transition-all duration-700" />
      <defs>
        <linearGradient id="rg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5eead4" />
          <stop offset="1" stopColor="#fde047" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Home({ go, openTopic }: { go: (v: View) => void; openTopic: (k: string) => void }) {
  const { stats, data, wrongMcq, wrongTfCount, reset } = useProgress();
  const total = mcqList.length + stats.tfTotal;
  const done = stats.mcqDone + stats.tfDone;
  const pct = Math.round((done / total) * 100);
  const acc = done ? Math.round(((stats.mcqCorrect + stats.tfCorrect) / done) * 100) : 0;
  const wrongTotal = wrongMcq.length + wrongTfCount;

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-teal-700 via-cyan-700 to-indigo-800 p-5 text-white shadow-2xl shadow-teal-900/30 sm:rounded-[2rem] sm:p-10">
        <HexDecor className="pointer-events-none absolute -right-10 -top-6 hidden h-72 w-96 text-white/15 float-slow sm:block" />
        <div className="relative grid items-center gap-5 sm:grid-cols-[1fr_auto] sm:gap-6">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-widest sm:text-xs">
              THPT Trung Phú · Hóa học 11 · 11TN2-48
            </div>
            <h1 className="text-[26px] font-extrabold leading-tight sm:text-5xl">
              Ôn tập <span className="text-amber-300">Học kỳ I</span>
              <br />
              Hóa học 11
            </h1>
            <p className="mt-3 max-w-xl text-[13px] leading-relaxed text-teal-50/90 sm:text-base">
              {mcqList.length} câu trắc nghiệm · {tfList.length} câu đúng/sai. Bấm chọn là hiện đáp án ngay, kèm giải thích chi tiết, công thức LaTeX và hình vẽ rõ nét. Câu sai được gom lại để ôn tập.
            </p>
            <div className="mt-5 flex flex-col gap-2.5 min-[420px]:flex-row sm:gap-3">
              <button onClick={() => go("mcq")} className="rounded-2xl bg-amber-300 px-5 py-3 text-center font-extrabold text-slate-900 shadow-lg transition hover:-translate-y-0.5 hover:bg-amber-200 active:scale-[0.99]">
                ▶ Bắt đầu làm trắc nghiệm
              </button>
              <button onClick={() => go("review")} className="rounded-2xl border-2 border-white/60 bg-white/10 px-5 py-3 font-bold backdrop-blur transition hover:bg-white/20 active:scale-[0.99]">
                🔁 Ôn câu sai {wrongTotal > 0 && <span className="ml-1 rounded-full bg-rose-500 px-2 py-0.5 text-xs">{wrongTotal}</span>}
              </button>
            </div>
          </div>
          <div className="relative mx-auto flex h-24 w-24 items-center justify-center sm:h-32 sm:w-32">
            <Ring pct={pct} />
            <div className="absolute text-center">
              <div className="text-2xl font-extrabold sm:text-3xl">{pct}%</div>
              <div className="text-[10px] uppercase tracking-wider text-teal-100 sm:text-[11px]">hoàn thành</div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-4">
        {[
          { l: "Trắc nghiệm đã làm", s: "TN", v: `${stats.mcqDone}/${mcqList.length}`, c: "text-teal-700 bg-teal-50 border-teal-200" },
          { l: "Đúng/Sai đã làm", s: "ĐS", v: `${stats.tfDone}/${stats.tfTotal}`, c: "text-indigo-700 bg-indigo-50 border-indigo-200" },
          { l: "Độ chính xác", s: "✓", v: `${acc}%`, c: "text-emerald-700 bg-emerald-50 border-emerald-200" },
          { l: "Câu cần ôn lại", s: "↺", v: String(wrongTotal), c: "text-rose-700 bg-rose-50 border-rose-200" },
        ].map((s) => (
          <div key={s.l} className={`rounded-2xl border p-3 sm:p-4 ${s.c}`}>
            <div className="text-2xl font-extrabold leading-none sm:text-3xl">{s.v}</div>
            <div className="mt-1 text-[11px] font-semibold uppercase tracking-wide opacity-80 sm:text-xs">{s.l}</div>
          </div>
        ))}
      </section>

      {/* Topics */}
      <section>
        <h2 className="mb-1 text-xl font-extrabold text-slate-800 sm:text-2xl">Phần I · Trắc nghiệm theo chuyên đề</h2>
        <p className="mb-4 text-sm text-slate-500 sm:text-base">Chọn chuyên đề để luyện tập tập trung.</p>
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {topics.map((t) => {
            const ids = topicIds(t.key);
            const d = ids.filter((i) => data.mcq[i] !== undefined).length;
            const w = ids.filter((i) => wrongMcq.includes(i)).length;
            return (
              <button
                key={t.key}
                onClick={() => openTopic(t.key)}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-3.5 text-left shadow-md transition hover:-translate-y-1 hover:shadow-xl active:scale-[0.99] sm:p-4"
              >
                <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${t.color}`} />
                <div className="flex items-start gap-3">
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${t.color} text-xl text-white shadow sm:h-12 sm:w-12 sm:text-2xl`}>
                    {t.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[15px] font-bold leading-snug text-slate-800 sm:text-base">{t.name}</div>
                    <div className="text-[11px] text-slate-500 sm:text-xs">
                      Câu {t.from}–{t.to} · {ids.length} câu
                    </div>
                  </div>
                  {w > 0 && <span className="shrink-0 rounded-full bg-rose-100 px-2 py-0.5 text-[11px] font-bold text-rose-600">{w} sai</span>}
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className={`h-full rounded-full bg-gradient-to-r ${t.color}`} style={{ width: `${(d / ids.length) * 100}%` }} />
                </div>
                <div className="mt-1 text-[11px] font-semibold text-slate-400 sm:text-xs">
                  {d}/{ids.length} đã làm
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Phần II */}
      <section>
        <button onClick={() => go("tf")} className="group flex w-full items-center gap-4 rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-700 p-5 text-left text-white shadow-xl transition hover:-translate-y-1 active:scale-[0.99] sm:p-6">
          <div className="text-3xl sm:text-4xl">✅❌</div>
          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-extrabold sm:text-xl">Phần II · Trắc nghiệm đúng – sai</h3>
            <p className="text-[13px] text-indigo-100 sm:text-base">
              {tfList.length} câu · {stats.tfTotal} ý nhận định, có giải thích từng ý.
            </p>
          </div>
          <span className="shrink-0 text-2xl transition group-hover:translate-x-1">→</span>
        </button>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-4 text-[13px] text-slate-600 sm:p-5 sm:text-sm">
        <h3 className="mb-2 font-extrabold text-slate-800">📌 Cách dùng</h3>
        <ul className="grid gap-1.5 sm:grid-cols-2">
          <li>• Bấm vào đáp án → <b>hiện đúng/sai ngay</b> và lời giải.</li>
          <li>• Nút <b>👁 Xem đáp án</b> để xem mà không bị tính sai.</li>
          <li>• Mục <b>🔁 Ôn câu sai</b> gom mọi câu bạn làm sai để luyện lại.</li>
          <li>• <b>Bảng câu hỏi</b> có nút đóng/mở, xanh = đúng, đỏ = sai.</li>
          <li>• Bật <b>⏭ Tự chuyển câu</b>: đúng thì sang nhanh, sai thì chậm lại để đọc lời giải.</li>
          <li>• Bàn phím: <b>A B C D</b> chọn đáp án, <b>← →</b> chuyển câu.</li>
          <li>• Tiến độ được lưu tự động trên trình duyệt.</li>
        </ul>
        <button
          onClick={() => confirm("Xóa toàn bộ tiến độ làm bài?") && reset()}
          className="mt-3 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-500 transition hover:border-rose-400 hover:text-rose-600"
        >
          Xóa tiến độ &amp; làm lại từ đầu
        </button>
      </section>
    </div>
  );
}
