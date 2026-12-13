import { useState } from "react";
import { Home, HexDecor, type View } from "./components/Home";
import { McqPractice } from "./components/Mcq";
import { ReviewView } from "./components/Review";
import { TfPractice } from "./components/Tf";
import { UpdateBanner } from "./components/UpdateBanner";
import { useAppUpdate } from "./lib/useAppUpdate";
import { mcqList, topicIds, topics } from "./data";
import { ProgressProvider, useProgress } from "./lib/progress";
import { RichText } from "./lib/RichText";

function Shell() {
  const [view, setView] = useState<View>("home");
  const [topic, setTopic] = useState("all");
  const { wrongMcq, wrongTfCount } = useProgress();
  const wrongTotal = wrongMcq.length + wrongTfCount;
  // Có bản mới (deploy lại trang) → tự tải lại sau 6 giây
  const update = useAppUpdate(6);

  const go = (v: View) => {
    setView(v);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const openTopic = (k: string) => {
    setTopic(k);
    go("mcq");
  };

  const tabs: { v: View; label: string; short: string; icon: string }[] = [
    { v: "home", label: "Trang chủ", short: "Nhà", icon: "🏠" },
    { v: "mcq", label: "Trắc nghiệm", short: "Trắc nghiệm", icon: "📝" },
    { v: "tf", label: "Đúng – Sai", short: "Đúng/Sai", icon: "✅" },
    { v: "review", label: "Ôn câu sai", short: "Ôn câu sai", icon: "🔁" },
  ];

  return (
    <div className="min-h-screen pb-[calc(4.5rem+env(safe-area-inset-bottom))] sm:pb-0">
      {update.available && <UpdateBanner secondsLeft={update.secondsLeft} onReload={update.reloadNow} onPostpone={update.postpone} />}

      <header className="safe-top sticky top-0 z-40 border-b border-white/10 bg-gradient-to-r from-slate-900 via-teal-900 to-indigo-900 text-white shadow-lg">
        <div className="mx-auto flex max-w-5xl items-center gap-2 px-3 py-2 sm:gap-3 sm:px-5">
          <button onClick={() => go("home")} className="flex min-w-0 items-center gap-2 text-left">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-cyan-500 text-xl shadow-lg float-slow sm:h-10 sm:w-10 sm:text-2xl">
              ⚗️
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[12px] font-extrabold tracking-wide sm:text-sm">HÓA HỌC 11 · ÔN TẬP HK I</span>
              <span className="block truncate text-[10px] text-teal-200 sm:text-[11px]">THPT Trung Phú</span>
            </span>
          </button>
          <nav className="ml-auto hidden items-center gap-1 sm:flex">
            {tabs.map((t) => (
              <button
                key={t.v}
                onClick={() => go(t.v)}
                className={`relative flex shrink-0 items-center gap-1.5 rounded-xl px-2.5 py-2 text-sm font-bold transition md:px-3 ${
                  view === t.v ? "bg-white text-teal-800 shadow" : "text-teal-100 hover:bg-white/10"
                }`}
              >
                <span>{t.icon}</span>
                <span className="hidden md:inline">{t.label}</span>
                {t.v === "review" && wrongTotal > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[11px] font-extrabold text-white">
                    {wrongTotal}
                  </span>
                )}
              </button>
            ))}
          </nav>
          <span className="max-w-[52%] shrink-0 truncate rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold text-teal-100 sm:hidden">
            {tabs.find((t) => t.v === view)?.short}
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-3 py-4 sm:px-5 sm:py-8">
        {view === "home" && <Home go={go} openTopic={openTopic} />}

        {view === "mcq" && (
          <div>
            <PageTitle icon="📝" title="Phần I · Trắc nghiệm" sub="Bấm vào đáp án để xem đúng/sai và lời giải ngay lập tức." />
            <div className="-mx-3 mb-4 flex gap-2 overflow-x-auto px-3 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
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
            <PageTitle icon="✅" title="Phần II · Đúng – Sai" sub="Với mỗi ý, chọn Đúng hoặc Sai – đáp án và giải thích hiện ngay." />
            <TfPractice />
          </div>
        )}

        {view === "review" && (
          <div>
            <ReviewView goHome={() => go("home")} />
          </div>
        )}
      </main>

      <footer className="relative mt-10 overflow-hidden border-t border-slate-200 bg-white/70 py-8 text-center text-sm text-slate-500">
        <HexDecor className="absolute left-4 top-0 hidden h-24 w-32 text-teal-200/60 sm:block" />
        <p className="px-4 font-semibold text-slate-600">Ôn tập Hóa học 11 – Học kỳ I · THPT Trung Phú</p>
        <p className="mt-1 px-4 overflow-x-auto">
          <RichText text={String.raw`{{N2 + 3H2 <=> 2NH3}}  ·  {{SO2 + 2H2S -> 3S + 2H2O}}  ·  $pH=-\lg[H^+]$`} />
        </p>
        <p className="mt-1 text-xs">Chúc bạn ôn tập thật tốt! 🧪</p>
      </footer>

      {/* Thanh điều hướng đáy cho điện thoại */}
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(15,23,42,0.08)] backdrop-blur sm:hidden">
        <div className="mx-auto flex max-w-md items-stretch">
          {tabs.map((t) => {
            const active = view === t.v;
            const isReview = t.v === "review";
            return (
              <button
                key={t.v}
                onClick={() => go(t.v)}
                aria-current={active ? "page" : undefined}
                className={`relative flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] font-bold transition ${
                  active ? (isReview ? "text-rose-600" : "text-teal-700") : "text-slate-500"
                }`}
              >
                <span className={`flex h-8 w-12 items-center justify-center rounded-xl text-lg transition ${active ? (isReview ? "bg-rose-100" : "bg-teal-100") : ""}`}>
                  {t.icon}
                </span>
                <span className="truncate px-0.5">{t.short}</span>
                {isReview && wrongTotal > 0 && (
                  <span className="absolute right-1/4 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[9px] font-extrabold text-white">
                    {wrongTotal}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

function PageTitle({ icon, title, sub }: { icon: string; title: string; sub: string }) {
  return (
    <div className="mb-4 flex items-center gap-3 sm:mb-5">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-xl shadow-md ring-1 ring-slate-200 sm:h-12 sm:w-12 sm:text-2xl">
        {icon}
      </div>
      <div className="min-w-0">
        <h1 className="text-lg font-extrabold leading-tight text-slate-800 sm:text-2xl">{title}</h1>
        <p className="text-[13px] text-slate-500 sm:text-sm">{sub}</p>
      </div>
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`shrink-0 rounded-full border-2 px-3 py-1.5 text-[13px] font-bold transition active:scale-95 sm:px-3.5 sm:text-sm ${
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
