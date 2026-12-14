import { useCallback, useEffect, useRef, useState } from "react";
import { ELEMENTS, LETTERS, mcqById, topicOf, type Mcq } from "../data";
import { AUTO_DELAY, useAutoNext } from "../lib/autoNext";
import { useProgress } from "../lib/progress";
import { RichText } from "../lib/RichText";
import { AutoNextToggle } from "./AutoNextToggle";
import { ConfirmDialog } from "./ConfirmDialog";
import { Figure } from "./Figures";
import { Pager } from "./Pager";
import { QuestionMap, type MapItem } from "./QuestionMap";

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
    <div className="pop-in mt-4 rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-yellow-50 p-3.5 sm:p-5">
      <div className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-amber-700">
        <span className="text-lg">💡</span> Giải thích chi tiết
      </div>
      <div className="text-[15px] leading-relaxed text-slate-700 sm:text-base">
        <RichText text={text} />
      </div>
      {fig && <Figure id={fig} correct />}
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
  autoNext,
  hasNext,
  onSkip,
}: {
  q: Mcq;
  selected?: number;
  peeked: boolean;
  onChoose: (i: number) => void;
  onPeek: () => void;
  onRetry: () => void;
  autoNext?: { delay: number; nextIn: number };
  hasNext: boolean;
  onSkip: () => void;
}) {
  const revealed = selected !== undefined || peeked;
  const topic = topicOf(q.id);
  const figOpts = q.opts[0].startsWith("@");
  const correct = selected === q.ans;
  const cd = autoNext && selected !== undefined && hasNext;
  const hasFig = q.fig !== undefined;
  // Đề bài có đáp án là hình → đề bài dùng hết chiều ngang để chừa chỗ cho lưới 2×2
  const wideQuestion = figOpts;
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-xl shadow-teal-900/5 sm:p-7">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 px-3 py-1 text-sm font-bold text-white">Câu {q.id}</span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
          {topic.icon} {topic.name}
        </span>
      </div>
      <div className={`text-[16px] leading-relaxed text-slate-800 sm:text-[17px] ${wideQuestion ? "clear-both" : ""}`}>
        <RichText text={q.q} />
      </div>
      {/* Hình minh hoạ: nằm cạnh đề bài khi màn hình đủ rộng để không thành khối dọc quá cao */}
      {hasFig && (
        <div className="clear-both mt-2 lg:float-right lg:ml-4 lg:mt-0 lg:w-[46%]">
          <Figure id={q.fig!} />
        </div>
      )}

      <div className={`mt-4 grid gap-2 sm:gap-2.5 ${figOpts ? "grid-cols-2" : ""}`}>
        {q.opts.map((o, i) => {
          const isAns = i === q.ans;
          const isSel = selected === i;
          let cls = "border-slate-200 bg-white hover:border-teal-400 hover:bg-teal-50/60 sm:hover:-translate-y-0.5";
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
              className={`group relative flex items-start gap-2 rounded-xl border-2 p-2 text-left transition-all duration-200 sm:gap-2.5 sm:rounded-2xl sm:p-2.5 ${cls} ${
                revealed ? "cursor-default" : "cursor-pointer"
              } ${figOpts ? "justify-center p-1.5 pt-6 sm:p-2 sm:pt-7" : ""}`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-sm font-extrabold sm:h-8 sm:w-8 ${
                  figOpts ? "absolute left-1 top-1 z-10 h-6 w-6 text-xs sm:left-1.5 sm:top-1.5 sm:h-7 sm:w-7" : "mt-0.5"
                } ${
                  revealed && isAns
                    ? "bg-emerald-500 text-white"
                    : revealed && isSel
                    ? "bg-rose-500 text-white"
                    : "bg-slate-100 text-slate-600 group-hover:bg-teal-500 group-hover:text-white"
                }`}
              >
                {revealed && isAns ? "✓" : revealed && isSel ? "✗" : LETTERS[i]}
              </span>
              <span className={`min-w-0 pt-0.5 text-[15px] text-slate-800 sm:text-[16px] ${figOpts ? "flex w-full justify-center" : "flex-1"}`}>
                {o.startsWith("@") ? <Figure id={o.slice(1)} /> : <RichText text={o} />}
              </span>
            </button>
          );
        })}
      </div>

      {!revealed && (
        <div className="mt-4 flex items-center justify-between gap-3 text-sm">
          <span className="hidden text-slate-400 lg:inline">Mẹo: nhấn phím A B C D hoặc 1–4 để chọn, ← → để chuyển câu</span>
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

          {cd && autoNext && (
            <button
              onClick={onSkip}
              title="Chuyển ngay sang câu tiếp"
              className="mt-3 flex w-full items-center gap-2 overflow-hidden rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-left text-sm font-semibold text-slate-600 transition hover:border-teal-300 hover:bg-teal-50/60"
            >
              <span className="shrink-0">{correct ? "⏭ Câu tiếp sau" : "🐢 Đọc kỹ nhé, câu tiếp sau"}</span>
              <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200">
                <span
                  key={`${q.id}-${correct}`}
                  className={`cd-bar absolute inset-y-0 left-0 rounded-full ${correct ? "bg-emerald-500" : "bg-rose-500"}`}
                  style={{ animationDuration: `${autoNext.delay}ms` }}
                />
              </span>
              <span className="shrink-0 tabular-nums">{(autoNext.nextIn / 1000).toFixed(1)}s</span>
            </button>
          )}
        </>
      )}
    </div>
  );
}

export function McqPractice({ ids, reviewMode = false }: { ids: number[]; reviewMode?: boolean }) {
  const { data, answerMcq, clearMcq } = useProgress();
  const [order, setOrder] = useState(ids);
  const [askReset, setAskReset] = useState(false);
  const [pos, setPos] = useState(0);
  const [local, setLocal] = useState<Record<number, number>>(() => (reviewMode ? {} : { ...data.mcq }));
  const [peek, setPeek] = useState<Record<number, boolean>>({});
  const [autoNext] = useAutoNext();
  const [autoFor, setAutoFor] = useState<number | null>(null);
  const [nextIn, setNextIn] = useState(0);
  const deadline = useRef(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  const id = order[pos];
  const q = mcqById.get(id)!;
  const isLast = pos >= order.length - 1;
  const sel = local[id];
  const delay = sel === undefined ? 0 : sel === q.ans ? AUTO_DELAY.correct : AUTO_DELAY.wrong;
  // Chỉ đếm khi câu này vừa được trả lời trong lượt hiện tại (không tự chạy khi xem lại câu cũ)
  const counting = autoNext && autoFor === id && sel !== undefined && !peek[id] && !isLast;

  const choose = useCallback(
    (i: number) => {
      setLocal((l) => (l[id] !== undefined ? l : { ...l, [id]: i }));
      answerMcq(id, i);
      setAutoFor(id);
    },
    [id, answerMcq]
  );

  const go = useCallback((p: number) => setPos(Math.max(0, Math.min(order.length - 1, p))), [order.length]);

  /** Người dùng tự chuyển câu → hủy hẹn giờ tự chuyển */
  const jump = useCallback(
    (p: number) => {
      setAutoFor(null);
      go(p);
    },
    [go]
  );

  // Đặt lại đồng hồ đếm mỗi khi trả lời / đổi câu / bật-tắt chế độ
  useEffect(() => {
    setNextIn(0);
    if (!counting) return;
    deadline.current = Date.now() + delay;
    setNextIn(delay);
    let raf = 0;
    let timer = 0;
    const tick = () => {
      const left = deadline.current - Date.now();
      setNextIn(left > 0 ? left : 0);
      if (left > 0) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    timer = window.setTimeout(() => {
      setAutoFor(null);
      go(pos + 1);
    }, delay);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [id, pos, delay, counting, go, autoNext]);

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
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      // Phím tắt hệ thống (Ctrl/⌘ + C để chép, Ctrl + A…) không được tính là chọn đáp án
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      // Đang mở hộp thoại xác nhận → không điều khiển câu hỏi phía sau
      if (askReset) return;
      const k = e.key.toLowerCase();
      const idx = ["a", "b", "c", "d"].indexOf(k) >= 0 ? ["a", "b", "c", "d"].indexOf(k) : ["1", "2", "3", "4"].indexOf(k);
      if (idx >= 0 && local[id] === undefined && !peek[id]) choose(idx);
      if (e.key === "ArrowRight") jump(pos + 1);
      if (e.key === "ArrowLeft") jump(pos - 1);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [id, local, peek, pos, choose, jump, askReset]);

  const status = (qid: number) => {
    const s = local[qid];
    if (s === undefined) return "idle" as const;
    return s === mcqById.get(qid)!.ans ? ("ok" as const) : ("bad" as const);
  };
  const ok = order.filter((x) => status(x) === "ok").length;
  const bad = order.filter((x) => status(x) === "bad").length;
  const left = order.length - ok - bad;

  const items: MapItem[] = order.map((qid) => ({ id: qid, status: status(qid), sub: ELEMENTS[qid - 1] }));
  /** Làm lại từ đầu: xoá đáp án đã chọn (và lưu lại), xáo lại thứ tự, về câu 1 */
  const startOver = () => {
    const scope = new Set(order.length ? order : ids);
    // Ở chế độ ôn câu sai chỉ cần làm lại lượt này, không xoá tiến độ đã lưu
    if (!reviewMode) clearMcq([...scope]);
    setLocal((l) => {
      const n = { ...l };
      for (const k of Object.keys(n)) if (scope.has(Number(k))) delete n[Number(k)];
      return n;
    });
    setPeek({});
    setAutoFor(null);
    setOrder(ids);
    setPos(0);
    setAskReset(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2 text-sm">
        <span className="rounded-full bg-emerald-100 px-3 py-1 font-bold text-emerald-700">✓ Đúng {ok}</span>
        <span className="rounded-full bg-rose-100 px-3 py-1 font-bold text-rose-700">✗ Sai {bad}</span>
        <span className="rounded-full bg-slate-100 px-3 py-1 font-bold text-slate-600">… Còn {left}</span>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <button
            onClick={() => {
              setOrder(shuffle(ids));
              setAutoFor(null);
              setPos(0);
            }}
            className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-600 transition hover:border-teal-400 active:scale-95"
          >
            🔀 Trộn câu
          </button>
          <button
            onClick={() => {
              setOrder(ids);
              setAutoFor(null);
              setPos(0);
            }}
            className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-600 transition hover:border-teal-400 active:scale-95"
          >
            ↧ Theo thứ tự
          </button>
          <button
            onClick={() => setAskReset(true)}
            title="Xoá các đáp án đã làm và bắt đầu lại từ câu 1"
            className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 font-semibold text-rose-600 transition hover:border-rose-400 hover:bg-rose-100 active:scale-95"
          >
            ↻ Làm lại
          </button>
        </div>
      </div>

      <div className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-slate-500">
        <AutoNextToggle />
        <span className="hidden sm:inline">
          Đúng +{(AUTO_DELAY.correct / 1000).toFixed(1)}s · Sai +{(AUTO_DELAY.wrong / 1000).toFixed(1)}s để đọc lời giải
        </span>
      </div>

      <div className="mb-5">
        <QuestionMap
          items={items}
          current={pos}
          onSelect={jump}
          title={`Bảng ${items.length} câu trắc nghiệm`}
          stats={{ ok, bad, left }}
          accent="teal"
        />
      </div>

      <div ref={cardRef} className="scroll-mt-20">
        <McqCard
          key={id}
          q={q}
          selected={local[id]}
          peeked={!!peek[id]}
          hasNext={!isLast}
          autoNext={counting ? { delay, nextIn } : undefined}
          onSkip={() => jump(pos + 1)}
          onChoose={choose}
          onPeek={() => setPeek((p) => ({ ...p, [id]: true }))}
          onRetry={() => {
            setLocal((l) => {
              const n = { ...l };
              delete n[id];
              return n;
            });
            setPeek((p) => ({ ...p, [id]: false }));
            setAutoFor(null);
          }}
        />
      </div>

      {isLast && (
        <div className="pop-in mt-2 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-800">
          <span>🏁 Đã tới câu cuối của phần này.</span>
          <button onClick={() => setAskReset(true)} className="rounded-lg bg-white px-3 py-1 font-bold text-emerald-700 shadow-sm hover:bg-emerald-100">
            ↻ Làm lại từ đầu
          </button>
        </div>
      )}

      <Pager pos={pos} total={order.length} onPrev={() => jump(pos - 1)} onNext={() => jump(pos + 1)} accent="teal" />

      <ConfirmDialog
        open={askReset}
        title="Làm lại từ đầu?"
        message={`Sẽ xoá đáp án của ${ok + bad}/${order.length} câu đã làm trong phần này và bắt đầu lại từ câu 1.`}
        confirmLabel="Xoá & làm lại"
        onConfirm={startOver}
        onCancel={() => setAskReset(false)}
      />
    </div>
  );
}
