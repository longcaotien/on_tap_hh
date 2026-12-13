import { mcqA } from "./mcqA";
import { mcqB } from "./mcqB";
import { mcqC } from "./mcqC";
import type { Mcq, Topic } from "./types";

export { tfList } from "./tf";
export { essays } from "./essay";
export type { Mcq, Tf, TfItem, Essay, Topic } from "./types";

export const mcqList: Mcq[] = [...mcqA, ...mcqB, ...mcqC].sort((a, b) => a.id - b.id);
export const mcqById = new Map(mcqList.map((q) => [q.id, q]));

export const topics: Topic[] = [
  { key: "equilibrium", name: "Cân bằng hóa học", icon: "⚖️", from: 1, to: 5, color: "from-sky-500 to-blue-600" },
  { key: "ph", name: "Sự điện li – pH", icon: "🧪", from: 6, to: 10, color: "from-violet-500 to-purple-600" },
  { key: "nitrogen", name: "Nitrogen", icon: "🌬️", from: 11, to: 18, color: "from-cyan-500 to-teal-600" },
  { key: "ammonia", name: "Ammonia – Muối ammonium", icon: "💧", from: 19, to: 27, color: "from-emerald-500 to-green-600" },
  { key: "nitric", name: "Nitric acid", icon: "☣️", from: 28, to: 34, color: "from-amber-500 to-orange-600" },
  { key: "eutro", name: "Phú dưỡng", icon: "🌿", from: 35, to: 39, color: "from-lime-500 to-green-600" },
  { key: "acidrain", name: "Mưa acid", icon: "🌧️", from: 40, to: 43, color: "from-slate-500 to-slate-700" },
  { key: "sulfur", name: "Sulfur – SO₂", icon: "🌋", from: 44, to: 48, color: "from-yellow-400 to-amber-500" },
  { key: "h2so4", name: "Sulfuric acid – Sulfate", icon: "⚗️", from: 49, to: 55, color: "from-rose-500 to-red-600" },
  { key: "organic", name: "Đại cương hóa hữu cơ", icon: "⬡", from: 56, to: 62, color: "from-fuchsia-500 to-pink-600" },
  { key: "separation", name: "Tách – tinh chế chất", icon: "🧫", from: 63, to: 68, color: "from-indigo-500 to-blue-600" },
  { key: "formula", name: "Công thức – Đồng phân", icon: "🔬", from: 69, to: 80, color: "from-teal-500 to-cyan-600" },
];

export const topicOf = (id: number) => topics.find((t) => id >= t.from && id <= t.to)!;
export const topicIds = (key: string) => {
  const t = topics.find((x) => x.key === key);
  return t ? mcqList.filter((q) => q.id >= t.from && q.id <= t.to).map((q) => q.id) : mcqList.map((q) => q.id);
};

export const ELEMENTS =
  "H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg".split(
    " "
  );

export const LETTERS = ["A", "B", "C", "D"] as const;
