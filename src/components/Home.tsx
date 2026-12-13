import { mcqList, tfList, topicIds, topics } from "../data";
import { useProgress } from "../lib/progress";

export type View = "home" | "mcq" | "tf" | "essay" | "review";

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
    <svg viewBox="0 0 130 130" className="h-32 w-32 -rotate-90">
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
    <div className="space-y-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-teal-700 via-cyan-700 to-indigo-800 p-6 text-white shadow-2xl shadow-teal-900/30 sm:p-10">
        <HexDecor className="absolute -right-10 -top-6 h-72 w-96 text-white/15 float-slow" />
        <div className="relative grid items-center gap-6 md:grid-cols-[1fr_auto]">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-widest">
              THPT Trung Phú · Hóa học 11 · 11TN2-48
            </div>
            <h1 className="text-3xl font-extrabold leading-tight sm:text-5xl">
              Ôn tập <span className="text-amber-300">Học kỳ I</span>
              <br />
              Hóa học 11
            </h1>
            <p className="mt-3 max-w-xl text-teal-50/90">
              80 câu trắc nghiệm · 10 câu đúng/sai · tự luận pH. Bấm chọn là hiện đáp án ngay, kèm giải thích chi tiết, công thức LaTeX và hình vẽ lại rõ nét. Câu sai được gom lại để ôn tập.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button onClick={() => go("mcq")} className="rounded-2xl bg-amber-300 px-6 py-3 font-extrabold text-slate-900 shadow-lg transition hover:-translate-y-0.5 hover:bg-amber-200">
                ▶ Bắt đầu làm trắc nghiệm
              </button>
              <button onClick={() => go("review")} className="rounded-2xl border-2 border-white/60 bg-white/10 px-6 py-3 font-bold backdrop-blur transition hover:bg-white/20">
                🔁 Ôn câu sai {wrongTotal > 0 && <span className="ml-1 rounded-full bg-rose-500 px-2 py-0.5 text-xs">{wrongTotal}</span>}
              </button>
            </div>
          </div>
          <div className="relative mx-auto flex h-32 w-32 items-center justify-center">
            <Ring pct={pct} />
            <div className="absolute text-center">
              <div className="text-3xl font-extrabold">{pct}%</div>
              <div className="text-[11px] uppercase tracking-wider text-teal-100">hoàn thành</div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          { l: "Trắc nghiệm đã làm", v: `${stats.mcqDone}/${mcqList.length}`, c: "text-teal-700 bg-teal-50 border-teal-200" },
          { l: "Đúng/Sai đã làm", v: `${stats.tfDone}/${stats.tfTotal}`, c: "text-indigo-700 bg-indigo-50 border-indigo-200" },
          { l: "Độ chính xác", v: `${acc}%`, c: "text-emerald-700 bg-emerald-50 border-emerald-200" },
          { l: "Câu cần ôn lại", v: String(wrongTotal), c: "text-rose-700 bg-rose-50 border-rose-200" },
        ].map((s) => (
          <div key={s.l} className={`rounded-2xl border p-4 ${s.c}`}>
            <div className="text-3xl font-extrabold">{s.v}</div>
            <div className="text-xs font-semibold uppercase tracking-wide opacity-80">{s.l}</div>
          </div>
        ))}
      </section>

      {/* Topics */}
      <section>
        <h2 className="mb-1 text-2xl font-extrabold text-slate-800">Phần I · Trắc nghiệm theo chuyên đề</h2>
        <p className="mb-4 text-slate-500">Chọn chuyên đề để luyện tập tập trung.</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((t) => {
            const ids = topicIds(t.key);
            const d = ids.filter((i) => data.mcq[i] !== undefined).length;
            const w = ids.filter((i) => wrongMcq.includes(i)).length;
            return (
              <button key={t.key} onClick={() => openTopic(t.key)} className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-md transition hover:-translate-y-1 hover:shadow-xl">
                <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${t.color}`} />
                <div className="flex items-start gap-3">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${t.color} text-2xl text-white shadow`}>{t.icon}</div>
                  <div className="min-w-0 flex-1">
                    <div className="font-bold text-slate-800">{t.name}</div>
                    <div className="text-xs text-slate-500">
                      Câu {t.from}–{t.to} · {ids.length} câu
                    </div>
                  </div>
                  {w > 0 && <span className="rounded-full bg-rose-100 px-2 py-0.5 text-xs font-bold text-rose-600">{w} sai</span>}
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className={`h-full rounded-full bg-gradient-to-r ${t.color}`} style={{ width: `${(d / ids.length) * 100}%` }} />
                </div>
                <div className="mt-1 text-xs font-semibold text-slate-400">
                  {d}/{ids.length} đã làm
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Phần II & III */}
      <section className="grid gap-4 md:grid-cols-2">
        <button onClick={() => go("tf")} className="rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-700 p-6 text-left text-white shadow-xl transition hover:-translate-y-1">
          <div className="text-4xl">✅❌</div>
          <h3 className="mt-2 text-xl font-extrabold">Phần II · Trắc nghiệm đúng – sai</h3>
          <p className="text-indigo-100">{tfList.length} câu · {stats.tfTotal} ý nhận định, có giải thích từng ý.</p>
        </button>
        <button onClick={() => go("essay")} className="rounded-3xl bg-gradient-to-br from-rose-500 to-orange-500 p-6 text-left text-white shadow-xl transition hover:-translate-y-1">
          <div className="text-4xl">🧮</div>
          <h3 className="mt-2 text-xl font-extrabold">Phần III · Tự luận tính pH</h3>
          <p className="text-orange-50">Giải từng bước, có ô nhập đáp số để kiểm tra ngay.</p>
        </button>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-5 text-sm text-slate-600">
        <h3 className="mb-2 font-extrabold text-slate-800">📌 Cách dùng</h3>
        <ul className="grid gap-1 sm:grid-cols-2">
          <li>• Bấm vào đáp án → <b>hiện đúng/sai ngay</b> và lời giải.</li>
          <li>• Nút <b>👁 Xem đáp án</b> để xem mà không bị tính sai.</li>
          <li>• Mục <b>🔁 Ôn câu sai</b> gom mọi câu bạn làm sai để luyện lại.</li>
          <li>• Bảng số câu hiển thị như <b>bảng tuần hoàn</b>: xanh = đúng, đỏ = sai.</li>
          <li>• Bàn phím: <b>A B C D</b> chọn đáp án, <b>← →</b> chuyển câu.</li>
          <li>• Tiến độ được lưu tự động trên trình duyệt.</li>
        </ul>
        <button
          onClick={() => confirm("Xóa toàn bộ tiến độ làm bài?") && reset()}
          className="mt-3 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-500 hover:border-rose-400 hover:text-rose-600"
        >
          Xóa tiến độ & làm lại từ đầu
        </button>
      </section>
    </div>
  );
}
