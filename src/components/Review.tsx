import { useState } from "react";
import { useProgress } from "../lib/progress";
import { McqPractice } from "./Mcq";
import { TfPractice } from "./Tf";

export function ReviewView({ goHome }: { goHome: () => void }) {
  const { wrongMcq, wrongTf, wrongTfCount } = useProgress();
  const [round, setRound] = useState(0);
  const [tab, setTab] = useState<"mcq" | "tf">(wrongMcq.length || !wrongTfCount ? "mcq" : "tf");
  // chụp lại danh sách câu sai khi bắt đầu mỗi lượt
  const [snap, setSnap] = useState(() => ({ mcq: wrongMcq, tf: wrongTf }));

  const refresh = () => {
    setSnap({ mcq: wrongMcq, tf: wrongTf });
    setRound((r) => r + 1);
  };

  if (snap.mcq.length === 0 && snap.tf.length === 0) {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-10 text-center">
        <div className="text-6xl">🏆</div>
        <h2 className="mt-3 text-2xl font-extrabold text-emerald-800">Chưa có câu sai nào!</h2>
        <p className="mt-1 text-emerald-700">Hãy làm bài ở các phần khác – những câu bạn trả lời sai sẽ tự động xuất hiện ở đây để ôn lại.</p>
        <div className="mt-5 flex justify-center gap-3">
          <button onClick={goHome} className="rounded-2xl bg-emerald-600 px-6 py-3 font-bold text-white hover:bg-emerald-700">
            Về trang chủ
          </button>
          {(wrongMcq.length > 0 || wrongTf.length > 0) && (
            <button onClick={refresh} className="rounded-2xl border-2 border-emerald-600 px-6 py-3 font-bold text-emerald-700">
              Cập nhật danh sách
            </button>
          )}
        </div>
      </div>
    );
  }

  const stillWrong = wrongMcq.filter((i) => snap.mcq.includes(i)).length;

  return (
    <div>
      <div className="mb-5 rounded-2xl border border-rose-200 bg-gradient-to-r from-rose-50 to-orange-50 p-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="text-3xl">🔁</div>
          <div className="min-w-0 flex-1">
            <h2 className="text-xl font-extrabold text-rose-800">Ôn tập câu sai</h2>
            <p className="text-sm text-rose-700">
              Làm lại các câu bạn đã sai – câu nào đúng sẽ được xóa khỏi danh sách ôn. Hiện còn <b>{stillWrong}</b> câu trắc nghiệm và <b>{wrongTfCount}</b> ý đúng/sai chưa nắm vững.
            </p>
          </div>
          <button onClick={refresh} className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-bold text-white hover:bg-rose-700">
            ⟳ Bắt đầu lượt ôn mới
          </button>
        </div>
        <div className="mt-3 flex gap-2">
          <button onClick={() => setTab("mcq")} className={`rounded-xl px-4 py-2 text-sm font-bold ${tab === "mcq" ? "bg-rose-600 text-white" : "bg-white text-rose-700"}`}>
            Trắc nghiệm ({snap.mcq.length})
          </button>
          <button onClick={() => setTab("tf")} className={`rounded-xl px-4 py-2 text-sm font-bold ${tab === "tf" ? "bg-rose-600 text-white" : "bg-white text-rose-700"}`}>
            Đúng – Sai ({snap.tf.reduce((s, w) => s + w.items.length, 0)} ý)
          </button>
        </div>
      </div>

      {tab === "mcq" ? (
        snap.mcq.length ? (
          <McqPractice key={`m${round}`} ids={snap.mcq} reviewMode />
        ) : (
          <p className="rounded-2xl bg-slate-100 p-6 text-center text-slate-500">Không có câu trắc nghiệm sai 🎉</p>
        )
      ) : snap.tf.length ? (
        <TfPractice key={`t${round}`} subset={snap.tf} />
      ) : (
        <p className="rounded-2xl bg-slate-100 p-6 text-center text-slate-500">Không có ý đúng/sai nào sai 🎉</p>
      )}
    </div>
  );
}
