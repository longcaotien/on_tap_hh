import { useState } from "react";
import { tfList, type Tf } from "../data";
import { useProgress, type WrongTf } from "../lib/progress";
import { RichText } from "../lib/RichText";

function TfCard({
  q,
  itemIdx,
  local,
  onAnswer,
  onReveal,
  revealAll,
  onRetry,
}: {
  q: Tf;
  itemIdx: number[];
  local: Record<string, boolean>;
  onAnswer: (key: string, v: boolean) => void;
  onReveal: () => void;
  revealAll: boolean;
  onRetry: () => void;
}) {
  const labels = q.labels ?? ["a", "b", "c", "d", "e", "f"];
  const done = itemIdx.filter((i) => local[`${q.id}-${i}`] !== undefined).length;
  const right = itemIdx.filter((i) => local[`${q.id}-${i}`] === q.items[i].ans).length;
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-xl shadow-teal-900/5 sm:p-7">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-3 py-1 text-sm font-bold text-white">Câu {q.id}</span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">Đúng – Sai</span>
        <span className="ml-auto rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700">
          {right}/{itemIdx.length} ý đúng
        </span>
      </div>
      <p className="mb-4 text-lg font-semibold text-slate-800">{q.q}</p>

      <div className="space-y-3">
        {itemIdx.map((i) => {
          const it = q.items[i];
          const key = `${q.id}-${i}`;
          const v = local[key];
          const shown = v !== undefined || revealAll;
          const correct = v === it.ans;
          const hasNum = /^\(\d\)/.test(it.t);
          return (
            <div
              key={key}
              className={`rounded-2xl border-2 p-3 transition sm:p-4 ${
                !shown ? "border-slate-200" : v === undefined ? "border-sky-300 bg-sky-50/50" : correct ? "border-emerald-400 bg-emerald-50/60" : "border-rose-400 bg-rose-50/60 shake"
              }`}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                <div className="flex-1 text-[16px] leading-relaxed text-slate-800">
                  {!hasNum && <span className="mr-2 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-sm font-extrabold text-slate-600">{labels[i]}</span>}
                  <RichText text={it.t} />
                </div>
                <div className="flex shrink-0 gap-2">
                  {[true, false].map((b) => {
                    const isAns = shown && it.ans === b;
                    const isSel = v === b;
                    let cls = "border-slate-200 bg-white text-slate-700 hover:border-teal-400 hover:bg-teal-50";
                    if (shown) {
                      if (isAns) cls = "border-emerald-500 bg-emerald-500 text-white";
                      else if (isSel) cls = "border-rose-500 bg-rose-500 text-white";
                      else cls = "border-slate-200 bg-white text-slate-400";
                    }
                    return (
                      <button
                        key={String(b)}
                        disabled={shown}
                        onClick={() => onAnswer(key, b)}
                        className={`w-20 rounded-xl border-2 py-2 text-sm font-extrabold transition ${cls}`}
                      >
                        {b ? "Đúng" : "Sai"}
                      </button>
                    );
                  })}
                </div>
              </div>
              {shown && (
                <div className="pop-in mt-3 rounded-xl bg-white/90 p-3 text-[15px] leading-relaxed text-slate-700 ring-1 ring-amber-200">
                  <span className="mr-1">💡</span>
                  <b className={it.ans ? "text-emerald-700" : "text-rose-700"}>Đáp án: {it.ans ? "ĐÚNG" : "SAI"}.</b> <RichText text={it.exp} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap justify-between gap-2 text-sm">
        <button onClick={onRetry} className="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-600 hover:border-teal-400">
          ↺ Làm lại câu này
        </button>
        {!revealAll && done < itemIdx.length && (
          <button onClick={onReveal} className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 font-semibold text-amber-700 hover:bg-amber-100">
            👁 Xem đáp án cả câu
          </button>
        )}
      </div>
    </div>
  );
}

export function TfPractice({ subset }: { subset?: WrongTf[] }) {
  const { answerTf, data } = useProgress();
  const list = subset ? subset.map((s) => ({ q: tfList.find((t) => t.id === s.qid)!, items: s.items })) : tfList.map((q) => ({ q, items: q.items.map((_, i) => i) }));
  const [pos, setPos] = useState(0);
  const [local, setLocal] = useState<Record<string, boolean>>(() => (subset ? {} : { ...data.tf }));
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const cur = list[pos];

  const score = (entry: (typeof list)[number]) => {
    const ans = entry.items.filter((i) => local[`${entry.q.id}-${i}`] !== undefined);
    if (ans.length < entry.items.length) return ans.length ? "part" : "idle";
    return entry.items.every((i) => local[`${entry.q.id}-${i}`] === entry.q.items[i].ans) ? "ok" : "bad";
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white/80 p-3">
        {list.map((e, i) => {
          const s = score(e);
          const cls =
            s === "ok"
              ? "border-emerald-500 bg-emerald-500 text-white"
              : s === "bad"
              ? "border-rose-500 bg-rose-500 text-white"
              : s === "part"
              ? "border-amber-400 bg-amber-100 text-amber-800"
              : "border-slate-200 bg-slate-50 text-slate-600 hover:border-indigo-400";
          return (
            <button key={e.q.id} onClick={() => setPos(i)} className={`h-11 w-11 rounded-lg border-2 text-sm font-extrabold transition ${cls} ${i === pos ? "ring-2 ring-offset-1 ring-indigo-500 scale-105" : ""}`}>
              {e.q.id}
            </button>
          );
        })}
      </div>

      <TfCard
        key={cur.q.id}
        q={cur.q}
        itemIdx={cur.items}
        local={local}
        revealAll={!!revealed[cur.q.id]}
        onAnswer={(k, v) => {
          setLocal((l) => ({ ...l, [k]: v }));
          const [qid, it] = k.split("-").map(Number);
          answerTf(qid, it, v);
        }}
        onReveal={() => setRevealed((r) => ({ ...r, [cur.q.id]: true }))}
        onRetry={() => {
          setLocal((l) => {
            const n = { ...l };
            cur.items.forEach((i) => delete n[`${cur.q.id}-${i}`]);
            return n;
          });
          setRevealed((r) => ({ ...r, [cur.q.id]: false }));
        }}
      />

      <div className="mt-5 flex items-center justify-between">
        <button onClick={() => setPos((p) => Math.max(0, p - 1))} disabled={pos === 0} className="rounded-2xl border-2 border-slate-200 bg-white px-5 py-3 font-bold text-slate-700 hover:border-indigo-400 disabled:opacity-40">
          ← Câu trước
        </button>
        <span className="text-sm font-semibold text-slate-500">
          {pos + 1} / {list.length}
        </span>
        <button onClick={() => setPos((p) => Math.min(list.length - 1, p + 1))} disabled={pos === list.length - 1} className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 font-bold text-white shadow-lg shadow-indigo-600/30 hover:brightness-110 disabled:opacity-40">
          Câu tiếp →
        </button>
      </div>
    </div>
  );
}
