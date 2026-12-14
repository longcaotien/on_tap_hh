import { useEffect, useRef, useState } from "react";
import { tfList, type Tf } from "../data";
import { AUTO_DELAY, useAutoNext } from "../lib/autoNext";
import { useProgress, type WrongTf } from "../lib/progress";
import { RichText } from "../lib/RichText";
import { AutoNextToggle } from "./AutoNextToggle";
import { ConfirmDialog } from "./ConfirmDialog";
import { Pager } from "./Pager";
import { QuestionMap, type MapItem } from "./QuestionMap";

function TfCard({
  q,
  itemIdx,
  local,
  onAnswer,
  onReveal,
  revealAll,
  onRetry,
  autoNext,
  focusItem,
  onSkip,
}: {
  q: Tf;
  itemIdx: number[];
  local: Record<string, boolean>;
  onAnswer: (key: string, v: boolean) => void;
  onReveal: () => void;
  revealAll: boolean;
  onRetry: () => void;
  autoNext?: { delay: number; nextIn: number; label: string; correct: boolean };
  focusItem?: number;
  onSkip: () => void;
}) {
  const labels = q.labels ?? ["a", "b", "c", "d", "e", "f"];
  const done = itemIdx.filter((i) => local[`${q.id}-${i}`] !== undefined).length;
  const right = itemIdx.filter((i) => local[`${q.id}-${i}`] === q.items[i].ans).length;

  // Cuộn tới ý sắp làm khi chế độ tự chuyển câu đang chạy
  const rows = useRef<Record<number, HTMLDivElement | null>>({});
  useEffect(() => {
    if (focusItem === undefined) return;
    rows.current[focusItem]?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [focusItem]);

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-xl shadow-indigo-900/5 sm:p-7">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-3 py-1 text-sm font-bold text-white">Câu {q.id}</span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">Đúng – Sai</span>
        <span className="ml-auto rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700">
          {right}/{itemIdx.length} ý đúng
        </span>
      </div>
      <p className="mb-4 text-[17px] font-semibold text-slate-800 sm:text-lg">
        <RichText text={q.q} />
      </p>

      <div className="space-y-2.5 sm:space-y-3">
        {itemIdx.map((i) => {
          const it = q.items[i];
          const key = `${q.id}-${i}`;
          const v = local[key];
          const shown = v !== undefined || revealAll;
          const correct = v === it.ans;
          const hasNum = /^\(\d\)/.test(it.t);
          const focused = focusItem === i && !shown;
          return (
            <div
              key={key}
              ref={(el) => {
                rows.current[i] = el;
              }}
              className={`rounded-2xl border-2 p-3 transition sm:p-4 ${
                !shown
                  ? focused
                    ? "border-teal-400 bg-teal-50/40 ring-2 ring-teal-200"
                    : "border-slate-200"
                  : v === undefined
                  ? "border-sky-300 bg-sky-50/50"
                  : correct
                  ? "border-emerald-400 bg-emerald-50/60"
                  : "border-rose-400 bg-rose-50/60 shake"
              }`}
            >
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-start sm:gap-3">
                <div className="min-w-0 flex-1 text-[15px] leading-relaxed text-slate-800 sm:text-[16px]">
                  {!hasNum && (
                    <span className="mr-2 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-sm font-extrabold text-slate-600">{labels[i]}</span>
                  )}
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
                        className={`flex-1 rounded-xl border-2 py-2 text-sm font-extrabold transition active:scale-95 sm:w-20 sm:flex-none ${cls}`}
                      >
                        {b ? "Đúng" : "Sai"}
                      </button>
                    );
                  })}
                </div>
              </div>
              {shown && (
                <div className="pop-in mt-3 rounded-xl bg-white/90 p-3 text-[14px] leading-relaxed text-slate-700 ring-1 ring-amber-200 sm:text-[15px]">
                  <span className="mr-1">💡</span>
                  <b className={it.ans ? "text-emerald-700" : "text-rose-700"}>Đáp án: {it.ans ? "ĐÚNG" : "SAI"}.</b> <RichText text={it.exp} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {autoNext && (
        <button
          onClick={onSkip}
          title="Chuyển ngay sang ý kế tiếp"
          className="mt-3 flex w-full items-center gap-2 overflow-hidden rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-left text-sm font-semibold text-slate-600 transition hover:border-indigo-300 hover:bg-indigo-50/60"
        >
          <span className="shrink-0">{autoNext.correct ? `⏭ Sang ${autoNext.label} sau` : `🐢 Đọc kỹ ${autoNext.label}, sau`}</span>
          <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200">
            <span
              key={`${autoNext.label}-${autoNext.correct}`}
              className={`cd-bar absolute inset-y-0 left-0 rounded-full ${autoNext.correct ? "bg-emerald-500" : "bg-rose-500"}`}
              style={{ animationDuration: `${autoNext.delay}ms` }}
            />
          </span>
          <span className="shrink-0 tabular-nums">{(autoNext.nextIn / 1000).toFixed(1)}s</span>
        </button>
      )}

      <div className="mt-4 flex flex-wrap justify-between gap-2 text-sm">
        <button onClick={onRetry} className="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-600 transition hover:border-teal-400 active:scale-95">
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
  const { answerTf, data, clearTf } = useProgress();
  const list = subset ? subset.map((s) => ({ q: tfList.find((t) => t.id === s.qid)!, items: s.items })) : tfList.map((q) => ({ q, items: q.items.map((_, i) => i) }));
  const [pos, setPos] = useState(0);
  const [local, setLocal] = useState<Record<string, boolean>>(() => (subset ? {} : { ...data.tf }));
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [askReset, setAskReset] = useState(false);
  const [autoNext] = useAutoNext();
  const [autoFor, setAutoFor] = useState<string | null>(null);
  const [nextIn, setNextIn] = useState(0);
  const autoRun = useRef(0);
  const cur = list[pos];
  const labels = cur.q.labels ?? ["a", "b", "c", "d", "e", "f"];

  const score = (entry: (typeof list)[number]) => {
    const ans = entry.items.filter((i) => local[`${entry.q.id}-${i}`] !== undefined);
    if (ans.length < entry.items.length) return ans.length ? ("part" as const) : ("idle" as const);
    return entry.items.every((i) => local[`${entry.q.id}-${i}`] === entry.q.items[i].ans) ? ("ok" as const) : ("bad" as const);
  };

  const go = (p: number) => {
    setAutoFor(null);
    setPos(Math.max(0, Math.min(list.length - 1, p)));
  };

  /** Ý/câu kế tiếp sẽ nhảy tới sau khi hết giờ */
  const targetOf = (key: string | null) => {
    if (!key) return null;
    const item = Number(key.split("-")[1]);
    const isFree = (i: number) => i !== item && local[`${cur.q.id}-${i}`] === undefined;
    return cur.items.find((i) => i > item && isFree(i)) ?? cur.items.find(isFree);
  };

  const pendingItem = targetOf(autoFor);
  const hasNextCard = pos < list.length - 1;
  const autoKey = autoFor === null ? "" : autoFor;
  const autoItem = autoKey ? Number(autoKey.split("-")[1]) : -1;
  const correctForAuto = autoKey !== "" && autoItem >= 0 ? local[autoKey] === cur.q.items[autoItem]?.ans : false;
  const delay = correctForAuto ? AUTO_DELAY.correct : AUTO_DELAY.wrong;
  const counting = autoNext && !!autoFor && !revealed[cur.q.id] && (pendingItem !== undefined || hasNextCard);
  const targetLabel = pendingItem != null ? `ý ${labels[pendingItem]}` : "câu sau";

  useEffect(() => {
    setNextIn(0);
    if (!counting) return;
    const run = ++autoRun.current;
    const deadline = Date.now() + delay;
    setNextIn(delay);
    let raf = 0;
    const tick = () => {
      const left = deadline - Date.now();
      setNextIn(left > 0 ? left : 0);
      if (left > 0) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const timer = window.setTimeout(() => {
      if (run !== autoRun.current) return;
      setAutoFor(null);
      if (pendingItem === undefined) setPos((p) => Math.min(list.length - 1, p + 1));
    }, delay);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [counting, autoFor, delay, pendingItem, pos]);

  const items: MapItem[] = list.map((e) => ({ id: e.q.id, status: score(e) }));

  /** Làm lại từ đầu: xoá các ý đã chọn của phạm vi đang luyện (cả trong localStorage) */
  const startOver = () => {
    const scope = new Set(list.flatMap((e) => e.items.map((i) => `${e.q.id}-${i}`)));
    clearTf([...scope]);
    setLocal((l) => {
      const n = { ...l };
      for (const k of Object.keys(n)) if (scope.has(k)) delete n[k];
      return n;
    });
    setRevealed({});
    setAutoFor(null);
    setPos(0);
    setAskReset(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-slate-500">
          <AutoNextToggle accent="indigo" />
          <span className="hidden sm:inline">
            Đúng +{(AUTO_DELAY.correct / 1000).toFixed(1)}s · Sai +{(AUTO_DELAY.wrong / 1000).toFixed(1)}s, tự sang ý kế tiếp
          </span>
        </div>
        <button
          onClick={() => setAskReset(true)}
          title="Xoá các ý đã chọn và bắt đầu lại từ câu 1"
          className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-[13px] font-semibold text-rose-600 transition hover:border-rose-400 hover:bg-rose-100 active:scale-95"
        >
          ↻ Làm lại
        </button>
      </div>

      <div className="mb-5">
        <QuestionMap items={items} current={pos} onSelect={go} title={`Bảng ${list.length} câu đúng – sai`} accent="indigo" unit="câu" />
      </div>

      <TfCard
        key={cur.q.id}
        q={cur.q}
        itemIdx={cur.items}
        local={local}
        revealAll={!!revealed[cur.q.id]}
        focusItem={counting && pendingItem != null ? pendingItem : undefined}
        autoNext={
          counting
            ? {
                delay,
                nextIn,
                label: targetLabel,
                correct: correctForAuto,
              }
            : undefined
        }
        onAnswer={(k, v) => {
          setLocal((l) => ({ ...l, [k]: v }));
          const [qid, it] = k.split("-").map(Number);
          answerTf(qid, it, v);
          setAutoFor(k);
        }}
        onSkip={() => {
          setAutoFor(null);
          if (pendingItem !== undefined) {
            /* ý kế tiếp đang chờ ở trên – chỉ cần dừng đếm ngược và làm tiếp */
          } else if (hasNextCard) setPos((p) => Math.min(list.length - 1, p + 1));
        }}
        onReveal={() => {
          setAutoFor(null);
          setRevealed((r) => ({ ...r, [cur.q.id]: true }));
        }}
        onRetry={() => {
          setLocal((l) => {
            const n = { ...l };
            cur.items.forEach((i) => delete n[`${cur.q.id}-${i}`]);
            return n;
          });
          setRevealed((r) => ({ ...r, [cur.q.id]: false }));
          setAutoFor(null);
        }}
      />

      <Pager pos={pos} total={list.length} onPrev={() => go(pos - 1)} onNext={() => go(pos + 1)} accent="indigo" />

      <ConfirmDialog
        open={askReset}
        title="Làm lại từ đầu?"
        message={`Sẽ xoá ${list.reduce((n, e) => n + e.items.filter((i) => local[`${e.q.id}-${i}`] !== undefined).length, 0)} ý đã chọn trong ${
          list.length
        } câu của phần này và bắt đầu lại từ câu 1.`}
        confirmLabel="Xoá & làm lại"
        accent="indigo"
        onConfirm={startOver}
        onCancel={() => setAskReset(false)}
      />
    </div>
  );
}
