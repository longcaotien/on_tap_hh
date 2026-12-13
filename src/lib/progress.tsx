import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { mcqById, mcqList, tfList, essays } from "../data";

interface ProgressData {
  mcq: Record<number, number>;
  tf: Record<string, boolean>;
  essay: Record<number, boolean>;
}

const KEY = "hoa11-hk1-trungphu-v1";
const empty: ProgressData = { mcq: {}, tf: {}, essay: {} };

function load(): ProgressData {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...empty, ...JSON.parse(raw) };
  } catch {
    /* ignore */
  }
  return empty;
}

export interface WrongTf {
  qid: number;
  items: number[];
}

interface Ctx {
  data: ProgressData;
  answerMcq: (id: number, idx: number) => void;
  answerTf: (qid: number, item: number, v: boolean) => void;
  answerEssay: (id: number, ok: boolean) => void;
  reset: () => void;
  wrongMcq: number[];
  wrongTf: WrongTf[];
  wrongTfCount: number;
  stats: {
    mcqDone: number;
    mcqCorrect: number;
    mcqWrong: number;
    tfDone: number;
    tfCorrect: number;
    tfTotal: number;
    essayDone: number;
  };
}

const ProgressContext = createContext<Ctx>(null as unknown as Ctx);
export const useProgress = () => useContext(ProgressContext);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<ProgressData>(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch {
      /* ignore */
    }
  }, [data]);

  const answerMcq = useCallback((id: number, idx: number) => setData((d) => ({ ...d, mcq: { ...d.mcq, [id]: idx } })), []);
  const answerTf = useCallback((qid: number, item: number, v: boolean) => setData((d) => ({ ...d, tf: { ...d.tf, [`${qid}-${item}`]: v } })), []);
  const answerEssay = useCallback((id: number, ok: boolean) => setData((d) => ({ ...d, essay: { ...d.essay, [id]: ok } })), []);
  const reset = useCallback(() => setData(empty), []);

  const value = useMemo<Ctx>(() => {
    const wrongMcq = mcqList.filter((q) => data.mcq[q.id] !== undefined && data.mcq[q.id] !== q.ans).map((q) => q.id);
    const wrongTf: WrongTf[] = [];
    let tfDone = 0;
    let tfCorrect = 0;
    let tfTotal = 0;
    tfList.forEach((q) => {
      const items: number[] = [];
      q.items.forEach((it, i) => {
        tfTotal++;
        const v = data.tf[`${q.id}-${i}`];
        if (v !== undefined) {
          tfDone++;
          if (v === it.ans) tfCorrect++;
          else items.push(i);
        }
      });
      if (items.length) wrongTf.push({ qid: q.id, items });
    });
    const mcqDone = Object.keys(data.mcq).filter((k) => mcqById.has(Number(k))).length;
    return {
      data,
      answerMcq,
      answerTf,
      answerEssay,
      reset,
      wrongMcq,
      wrongTf,
      wrongTfCount: wrongTf.reduce((s, w) => s + w.items.length, 0),
      stats: {
        mcqDone,
        mcqCorrect: mcqDone - wrongMcq.length,
        mcqWrong: wrongMcq.length,
        tfDone,
        tfCorrect,
        tfTotal,
        essayDone: essays.filter((e) => data.essay[e.id] !== undefined).length,
      },
    };
  }, [data, answerMcq, answerTf, answerEssay, reset]);

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}
