import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { mcqById, mcqList, tfList } from "../data";

interface ProgressData {
  mcq: Record<number, number>;
  tf: Record<string, boolean>;
}

const KEY = "hoa11-hk1-trungphu-v1";
const empty: ProgressData = { mcq: {}, tf: {} };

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
  reset: () => void;
  /** Xoá kết quả của một số câu trắc nghiệm (vd: reset riêng một chuyên đề) */
  clearMcq: (ids: number[]) => void;
  /** Xoá kết quả của một số ý đúng – sai; không truyền gì = xoá hết phần đúng – sai */
  clearTf: (keys?: string[]) => void;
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
  const reset = useCallback(() => setData(empty), []);

  const clearMcq = useCallback((ids: number[]) => {
    const drop = new Set(ids);
    setData((d) => {
      const mcq = { ...d.mcq };
      let changed = false;
      for (const k of Object.keys(mcq)) {
        if (drop.has(Number(k))) {
          delete mcq[Number(k)];
          changed = true;
        }
      }
      return changed ? { ...d, mcq } : d;
    });
  }, []);

  const clearTf = useCallback((keys?: string[]) => {
    setData((d) => {
      if (!keys) return { ...d, tf: {} };
      const drop = new Set(keys);
      const tf = { ...d.tf };
      let changed = false;
      for (const k of Object.keys(tf)) {
        if (drop.has(k)) {
          delete tf[k];
          changed = true;
        }
      }
      return changed ? { ...d, tf } : d;
    });
  }, []);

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
      reset,
      clearMcq,
      clearTf,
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
      },
    };
  }, [data, answerMcq, answerTf, reset, clearMcq, clearTf]);

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}
