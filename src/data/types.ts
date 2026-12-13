export interface Mcq {
  id: number;
  q: string;
  /** Hình vẽ minh họa đề bài (id trong Figures) */
  fig?: string;
  /** Hình minh họa cho lời giải */
  expFig?: string;
  /** 4 đáp án; nếu bắt đầu bằng "@" thì là id hình vẽ */
  opts: [string, string, string, string];
  ans: 0 | 1 | 2 | 3;
  exp: string;
}

export interface TfItem {
  t: string;
  ans: boolean;
  exp: string;
}

export interface Tf {
  id: number;
  q: string;
  items: TfItem[];
  labels?: string[];
}

export interface Essay {
  id: number;
  title: string;
  q: string;
  /** đáp số (pH) */
  answer: number;
  tolerance: number;
  unit: string;
  steps: string[];
  note?: string;
}

export interface Topic {
  key: string;
  name: string;
  icon: string;
  from: number;
  to: number;
  color: string;
}
