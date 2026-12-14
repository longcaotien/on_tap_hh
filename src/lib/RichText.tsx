import katex from "katex";
import "katex/contrib/mhchem";
import "katex/dist/katex.min.css";
import { Fragment, useMemo, type ReactNode } from "react";

/**
 * Cú pháp:
 *  {{H2SO4 + 2NaOH -> Na2SO4 + 2H2O}}  → công thức hóa học (mhchem \ce)
 *  $ ... $                             → LaTeX inline
 *  $$ ... $$                           → LaTeX dạng khối
 *  **đậm**                             → chữ đậm (bên trong có thể có {{...}} hoặc $...$)
 *  xuống dòng "\n"                     → <br/>
 */
const TOKEN = /(\{\{[^}]+?\}\}|\$\$[\s\S]+?\$\$|\$[^$]+?\$|\*\*[^*]+?\*\*|\n)/g;

export function renderTex(src: string, display = false) {
  try {
    return katex.renderToString(src, {
      throwOnError: false,
      displayMode: display,
      strict: false,
      output: "html",
    });
  } catch {
    return src;
  }
}

/* ------------------------------------------------------------------ */
/*  Phương trình hóa học: cho phép xuống dòng                          */
/* ------------------------------------------------------------------ */
/*
 * KaTeX gói TOÀN BỘ một biểu thức \ce{...} vào đúng một khối "nowrap", nên một
 * phương trình dài (vd. N2 -> NO -> NO2 -> HNO3 …) không có chỗ nào để xuống
 * dòng và tràn ra khỏi khung, thậm chí làm cả trang rộng ra trên điện thoại.
 *
 * Cách xử lý: tách phương trình tại dấu "+" và mũi tên (chỉ khi nhận ra chắc
 * chắn), mỗi đoạn được dựng riêng bằng \ce{} và nối lại bằng điểm ngắt dòng.
 * Chỗ nào không chắc thì giữ nguyên là một khối → kết quả không bao giờ sai.
 */

/** Mũi tên mhchem đứng riêng: ->, -->, =>, <-, <->, <=>, <=>> …, kèm tối đa 2 nhãn [..][..] */
const ARROW = /^(?:<[-=]+>{0,2}|[-=]+>{1,2})(?:\[[^\]]*\]){0,2}$/;

/** Tách theo khoảng trắng nằm ngoài mọi cặp ngoặc; trả null nếu ngoặc không cân */
function splitTopLevel(src: string): string[] | null {
  const out: string[] = [];
  let cur = "";
  let depth = 0;
  for (const ch of src) {
    if (ch === "[" || ch === "(" || ch === "{") depth++;
    else if (ch === "]" || ch === ")" || ch === "}") depth--;
    if (depth < 0) return null;
    if (depth === 0 && /\s/.test(ch)) {
      if (cur) out.push(cur);
      cur = "";
    } else {
      cur += ch;
    }
  }
  if (depth !== 0) return null;
  if (cur) out.push(cur);
  return out;
}

type Connector = { kind: "plus" } | { kind: "arrow"; src: string };
interface ChemPart {
  /** đoạn công thức (chuỗi \ce), có thể rỗng nếu bắt đầu bằng "+" / mũi tên */
  ce: string;
  /** dấu nối đứng ngay sau đoạn này */
  op?: Connector;
}

function chemParts(src: string): ChemPart[] {
  const toks = splitTopLevel(src.trim());
  if (!toks) return [{ ce: src }];
  const parts: ChemPart[] = [];
  let cur: string[] = [];
  const flush = (op?: Connector) => {
    parts.push({ ce: cur.join(" "), op });
    cur = [];
  };
  for (const t of toks) {
    if (t === "+") flush({ kind: "plus" });
    else if (ARROW.test(t)) flush({ kind: "arrow", src: t });
    else cur.push(t);
  }
  if (cur.length) flush();
  return parts;
}

const ce = (s: string) => renderTex("\\ce{" + s + "}");

function Chem({ src }: { src: string }) {
  const parts = useMemo(() => chemParts(src), [src]);

  // Không có "+" hay mũi tên để tách → dựng nguyên khối như trước
  if (parts.length === 1 && !parts[0].op) {
    return <span className="chem-inline" dangerouslySetInnerHTML={{ __html: ce(src) }} />;
  }

  return (
    <span className="chem-inline">
      {parts.map((p, i) => (
        <Fragment key={i}>
          {/* đoạn + dấu nối đi liền nhau; chỉ được ngắt dòng SAU dấu nối */}
          <span className="whitespace-nowrap">
            {p.ce && <span dangerouslySetInnerHTML={{ __html: ce(p.ce) }} />}
            {p.op?.kind === "plus" && <span className="chem-op" dangerouslySetInnerHTML={{ __html: renderTex("\\mathord{+}") }} />}
            {p.op?.kind === "arrow" && <span className="chem-arrow" dangerouslySetInnerHTML={{ __html: ce(p.op.src) }} />}
          </span>
          {/* điểm ngắt dòng vô hình */}
          {i < parts.length - 1 && "​"}
        </Fragment>
      ))}
    </span>
  );
}

/* ------------------------------------------------------------------ */

function render(text: string, prefix = ""): ReactNode[] {
  return text.split(TOKEN).map((p, i) => {
    const key = `${prefix}${i}`;
    if (!p) return null;
    if (p === "\n") return <br key={key} />;
    if (p.startsWith("{{")) return <Chem key={key} src={p.slice(2, -2)} />;
    if (p.startsWith("$$")) {
      return (
        <span
          key={key}
          className="block my-2 overflow-x-auto"
          dangerouslySetInnerHTML={{ __html: renderTex(p.slice(2, -2), true) }}
        />
      );
    }
    if (p.startsWith("$")) {
      return <span key={key} dangerouslySetInnerHTML={{ __html: renderTex(p.slice(1, -1)) }} />;
    }
    if (p.startsWith("**")) {
      // Chữ đậm có thể chứa công thức → dựng đệ quy (nội dung bên trong không còn "**")
      return (
        <strong key={key} className="font-semibold text-slate-900">
          {render(p.slice(2, -2), `${key}.`)}
        </strong>
      );
    }
    return <Fragment key={key}>{p}</Fragment>;
  });
}

export function RichText({ text, className }: { text: string; className?: string }) {
  const nodes = useMemo(() => render(text), [text]);
  return <span className={className}>{nodes}</span>;
}
