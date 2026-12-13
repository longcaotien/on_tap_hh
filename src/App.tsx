import { useState } from "react";
import { EssayView } from "./components/EssayView";
import { Home, HexDecor, type View } from "./components/Home";
import { McqPractice } from "./components/Mcq";
import { ReviewView } from "./components/Review";
import { TfPractice } from "./components/Tf";
import { mcqList, topicIds, topics } from "./data";
import { ProgressProvider, useProgress } from "./lib/progress";
import { RichText } from "./lib/RichText";

function Shell() {
  const [view, setView] = useState<View>("home");
  const [topic, setTopic] = useState("all");
  const { wrongMcq, wrongTfCount } = useProgress();
  const wrongTotal = wrongMcq.length + wrongTfCount;

  const go = (v: View) => {
    setView(v);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const openTopic = (k: string) => {
    setTopic(k);
    go("mcq");
  };

  const tabs: { v: View; label: string; icon: string }[] = [
    { v: "home", label: "Trang chủ", icon: "🏠" },
    { v: "mcq", label: "Trắc nghiệm", icon: "📝" },
    { v: "tf", label: "Đúng – Sai", icon: "✅" },
    { v: "essay", label: "Tự luận", icon: "🧮" },
    { v: "review", label: "Ôn câu sai", icon: "🔁" },
  ];

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-gradient-to-r from-slate-900 via-teal-900 to-indigo-900 text-white shadow-lg">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-3 py-2 sm:px-5">
          <button onClick={() => go("home")} className="flex items-center gap-2 text-left">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-cyan-500 text-2xl shadow-lg float-slow">⚗️</span>
            <span className="hidden leading-tight sm:block">
              <span className="block text-sm font-extrabold tracking-wide">HÓA HỌC 11 · ÔN TẬP HK I</span>
              <span className="block text-[11px] text-teal-200">THPT Trung Phú</span>
            </span>
          </button>
          <nav className="ml-auto flex gap-1 overflow-x-auto">
            {tabs.map((t) => (
              <button
                key={t.v}
                onClick={() => go(t.v)}
                className={`relative flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-bold transition ${
                  view === t.v ? "bg-white text-teal-800 shadow" : "text-teal-100 hover:bg-white/10"
                }`}
              >
                <span>{t.icon}</span>
                <span className="hidden md:inline">{t.label}</span>
                {t.v === "review" && wrongTotal > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[11px] font-extrabold text-white">{wrongTotal}</span>
                )}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-3 py-6 sm:px-5 sm:py-8">
        {view === "home" && <Home go={go} openTopic={openTopic} />}

        {view === "mcq" && (
          <div>
            <PageTitle icon="📝" title="Phần I · Trắc nghiệm 4 lựa chọn" sub="Bấm vào đáp án để xem đúng/sai và lời giải ngay lập tức." />
            <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
              <Chip active={topic === "all"} onClick={() => setTopic("all")}>
                Tất cả ({mcqList.length})
              </Chip>
              {topics.map((t) => (
                <Chip key={t.key} active={topic === t.key} onClick={() => setTopic(t.key)}>
                  {t.icon} {t.name}
                </Chip>
              ))}
            </div>
            <McqPractice key={topic} ids={topicIds(topic)} />
          </div>
        )}

        {view === "tf" && (
          <div>
            <PageTitle icon="✅" title="Phần II · Trắc nghiệm đúng – sai" sub="Với mỗi ý, chọn Đúng hoặc Sai – đáp án và giải thích hiện ngay." />
            <TfPractice />
          </div>
        )}

        {view === "essay" && (
          <div>
            <PageTitle icon="🧮" title="Phần III · Tự luận" sub="Tính pH của dung dịch sau phản ứng acid – base." />
            <EssayView />
          </div>
        )}

        {view === "review" && (
          <div>
            <ReviewView goHome={() => go("home")} />
          </div>
        )}
      </main>

      <footer className="relative mt-10 overflow-hidden border-t border-slate-200 bg-white/70 py-8 text-center text-sm text-slate-500">
        <HexDecor className="absolute left-4 top-0 h-24 w-32 text-teal-200/60" />
        <p className="font-semibold text-slate-600">Ôn tập Hóa học 11 – Học kỳ I · THPT Trung Phú</p>
        <p className="mt-1">
          <RichText text={String.raw`{{N2 + 3H2 <=> 2NH3}}  ·  {{SO2 + 2H2S -> 3S + 2H2O}}  ·  $pH=-\lg[H^+]$`} />
        </p>
        <p className="mt-1 text-xs">Chúc bạn ôn tập thật tốt! 🧪</p>
      </footer>
    </div>
  );
}

function PageTitle({ icon, title, sub }: { icon: string; title: string; sub: string }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-2xl shadow-md ring-1 ring-slate-200">{icon}</div>
      <div>
        <h1 className="text-xl font-extrabold text-slate-800 sm:text-2xl">{title}</h1>
        <p className="text-sm text-slate-500">{sub}</p>
      </div>
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`shrink-0 rounded-full border-2 px-3.5 py-1.5 text-sm font-bold transition ${
        active ? "border-teal-600 bg-teal-600 text-white shadow" : "border-slate-200 bg-white text-slate-600 hover:border-teal-400"
      }`}
    >
      {children}
    </button>
  );
}

export default function App() {
  return (
    <ProgressProvider>
      <Shell />
    </ProgressProvider>
  );
}
