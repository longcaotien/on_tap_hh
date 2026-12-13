import { useCallback, useEffect, useRef, useState } from "react";
import { ELEMENTS, LETTERS, mcqById, topicOf, type Mcq } from "../data";
import { useProgress } from "../lib/progress";
import { RichText } from "../lib/RichText";
import { Figure } from "./Figures";

function shuffle<T>(a: T[]) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

export function Explanation({ text, fig }: { text: string; fig?: string }) {
  return (
    <div className="pop-in mt-4 rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-yellow-50 p-4 sm:p-5">
      <div className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-amber-700">
        <span className="text-lg">💡</span> Giải thích chi tiết
      </div>
      <div className="leading-relaxed text-slate-700 text-[15px]">
        <RichText text={text} />
      </div>
      {fig && <Figure id={fig} />}
    </div>
  );
}

function McqCard({
  q,
  selected,
  peeked,
  onChoose,
  onPeek,
  onRetry,
}: {
  q: Mcq;
  selected?: number;
  peeked: boolean;
  onChoose: (i: number) => void;
  onPeek: () => void;
  onRetry: () => void;
}) {
  const revealed = selected !== undefined || peeked;
  const topic = topicOf(q.id);
  const figOpts = q.opts[0].startsWith("@");
  const correct = selected === q.ans;
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-xl shadow-teal-900/5 sm:p-7">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 px-3 py-1 text-sm font-bold text-white">Câu {q.id}</span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
          {topic.icon} {topic.name}
        </span>
      </div>
      <div className="text-[17px] leading-relaxed text-slate-800">
        <RichText text={q.q} />
      </div>
      {q.fig && <Figure id={q.fig} />}

      <div className={`mt-5 grid gap-3 ${figOpts ? "sm:grid-cols-2" : ""}`}>
        {q.opts.map((o, i) => {
          const isAns = i === q.ans;
          const isSel = selected === i;
          let cls = "border-slate-200 bg-white hover:border-teal-400 hover:bg-teal-50/60 hover:-translate-y-0.5";
          if (revealed) {
            if (isAns) cls = "border-emerald-500 bg-emerald-50 ring-2 ring-emerald-300/60";
            else if (isSel) cls = "border-rose-500 bg-rose-50 shake";
            else cls = "border-slate-200 bg-white opacity-60";
          }
          return (
            <button
              key={i}
              onClick={() => !revealed && onChoose(i)}
              disabled={revealed}
              className={`group flex items-start gap-3 rounded-2xl border-2 p-3 text-left transition-all duration-200 ${cls} ${revealed ? "cursor-default" : "cursor-pointer"}`}
            >
              <span
                className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-extrabold ${
                  revealed && isAns
                    ? "bg-emerald-500 text-white"
                    : revealed && isSel
                    ? "bg-rose-500 text-white"
                    : "bg-slate-100 text-slate-600 group-hover:bg-teal-500 group-hover:text-white"
                }`}
              >
                {revealed && isAns ? "✓" : revealed && isSel ? "✗" : LETTERS[i]}
              </span>
              <span className="min-w-0 flex-1 pt-0.5 text-[16px] text-slate-800">
                {o.startsWith("@") ? <Figure id={o.slice(1)} /> : <RichText text={o} />}
              </span>
            </button>
          );
        })}
      </div>

      {!revealed && (
        <div className="mt-4 flex items-center justify-between gap-3 text-sm">
          <span className="text-slate-400 hidden sm:inline">Mẹo: nhấn phím A B C D hoặc 1–4 để chọn, ← → để chuyển câu</span>
          <button onClick={onPeek} className="ml-auto rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 font-semibold text-amber-700 hover:bg-amber-100">
            👁 Xem đáp án
          </button>
        </div>
      )}

      {revealed && (
        <>
          <div
            className={`pop-in mt-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl px-4 py-3 font-semibold ${
              selected === undefined ? "bg-sky-50 text-sky-800" : correct ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"
            }`}
          >
            <span>
              {selected === undefined
                ? `Đáp án đúng: ${LETTERS[q.ans]}`
                : correct
                ? "🎉 Chính xác! Bạn chọn đúng " + LETTERS[q.ans]
                : `Chưa đúng — bạn chọn ${LETTERS[selected]}, đáp án đúng là ${LETTERS[q.ans]}`}
            </span>
            <button onClick={onRetry} className="rounded-lg bg-white/70 px-3 py-1 text-sm hover:bg-white">
              ↺ Làm lại câu này
            </button>
          </div>
          <Explanation text={q.exp} fig={q.expFig} />
        </>
      )}
    </div>
  );
}

export function McqPractice({ ids, reviewMode = false }: { ids: number[]; reviewMode?: boolean }) {
  const { data, answerMcq } = useProgress();
  const [order, setOrder] = useState(ids);
  const [pos, setPos] = useState(0);
  const [local, setLocal] = useState<Record<number, number>>(() => (reviewMode ? {} : { ...data.mcq }));
  const [peek, setPeek] = useState<Record<number, boolean>>({});
  const cardRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  const id = order[pos];
  const q = mcqById.get(id)!;

  const choose = useCallback(
    (i: number) => {
      setLocal((l) => (l[id] !== undefined ? l : { ...l, [id]: i }));
      answerMcq(id, i);
    },
    [id, answerMcq]
  );

  const go = useCallback((p: number) => setPos(Math.max(0, Math.min(order.length - 1, p))), [order.length]);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    cardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [pos]);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      const k = e.key.toLowerCase();
      const idx = ["a", "b", "c", "d"].indexOf(k) >= 0 ? ["a", "b", "c", "d"].indexOf(k) : ["1", "2", "3", "4"].indexOf(k);
      if (idx >= 0 && local[id] === undefined && !peek[id]) choose(idx);
      if (e.key === "ArrowRight") go(pos + 1);
      if (e.key === "ArrowLeft") go(pos - 1);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [id, local, peek, pos, choose, go]);

  const status = (qid: number) => {
    const s = local[qid];
    if (s === undefined) return "idle";
    return s === mcqById.get(qid)!.ans ? "ok" : "bad";
  };
  const ok = order.filter((x) => status(x) === "ok").length;
  const bad = order.filter((x) => status(x) === "bad").length;
  const left = order.length - ok - bad;

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2 text-sm">
        <span className="rounded-full bg-emerald-100 px-3 py-1 font-bold text-emerald-700">✓ Đúng {ok}</span>
        <span className="rounded-full bg-rose-100 px-3 py-1 font-bold text-rose-700">✗ Sai {bad}</span>
        <span className="rounded-full bg-slate-100 px-3 py-1 font-bold text-slate-600">… Còn {left}</span>
        <div className="ml-auto flex gap-2">
          <button
            onClick={() => {
              setOrder(shuffle(ids));
              setPos(0);
            }}
            className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-600 hover:border-teal-400"
          >
            🔀 Trộn câu
          </button>
          <button
            onClick={() => {
              setOrder(ids);
              setPos(0);
            }}
            className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-600 hover:border-teal-400"
          >
            ↧ Theo thứ tự
          </button>
        </div>
      </div>

      <div className="mb-5 flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white/80 p-3">
        {order.map((qid, i) => {
          const s = status(qid);
          const cls =
            s === "ok"
              ? "border-emerald-500 bg-emerald-500 text-white"
              : s === "bad"
              ? "border-rose-500 bg-rose-500 text-white"
              : "border-slate-200 bg-slate-50 text-slate-600 hover:border-teal-400 hover:bg-teal-50";
          return (
            <button
              key={qid}
              onClick={() => go(i)}
              title={`Câu ${qid}`}
              className={`relative h-12 w-11 rounded-lg border-2 text-center transition ${cls} ${i === pos ? "ring-2 ring-offset-1 ring-indigo-500 scale-105" : ""}`}
            >
              <span className="absolute right-1 top-0.5 text-[8px] font-semibold opacity-70">{ELEMENTS[qid - 1]}</span>
              <span className="text-sm font-extrabold leading-[3rem]">{qid}</span>
            </button>
          );
        })}
      </div>

      <div ref={cardRef} className="scroll-mt-24">
        <McqCard
          key={id}
          q={q}
          selected={local[id]}
          peeked={!!peek[id]}
          onChoose={choose}
          onPeek={() => setPeek((p) => ({ ...p, [id]: true }))}
          onRetry={() => {
            setLocal((l) => {
              const n = { ...l };
              delete n[id];
              return n;
            });
            setPeek((p) => ({ ...p, [id]: false }));
          }}
        />
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <button
          onClick={() => go(pos - 1)}
          disabled={pos === 0}
          className="rounded-2xl border-2 border-slate-200 bg-white px-5 py-3 font-bold text-slate-700 transition hover:border-teal-400 disabled:opacity-40"
        >
          ← Câu trước
        </button>
        <span className="text-sm font-semibold text-slate-500">
          {pos + 1} / {order.length}
        </span>
        <button
          onClick={() => go(pos + 1)}
          disabled={pos === order.length - 1}
          className="rounded-2xl bg-gradient-to-r from-teal-600 to-cyan-600 px-5 py-3 font-bold text-white shadow-lg shadow-teal-600/30 transition hover:brightness-110 disabled:opacity-40"
        >
          Câu tiếp →
        </button>
      </div>
    </div>
  );
}
