import katex from "katex";
import "katex/contrib/mhchem";
import "katex/dist/katex.min.css";
import { Fragment, useMemo } from "react";

/**
 * Cú pháp:
 *  {{H2SO4 + 2NaOH -> Na2SO4 + 2H2O}}  → công thức hóa học (mhchem \ce)
 *  $ ... $                             → LaTeX inline
 *  $$ ... $$                           → LaTeX dạng khối
 *  **đậm**                             → chữ đậm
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

export function RichText({ text, className }: { text: string; className?: string }) {
  const nodes = useMemo(() => {
    const parts = text.split(TOKEN);
    return parts.map((p, i) => {
      if (!p) return null;
      if (p === "\n") return <br key={i} />;
      if (p.startsWith("{{")) {
        return (
          <span
            key={i}
            className="chem-inline"
            dangerouslySetInnerHTML={{ __html: renderTex("\\ce{" + p.slice(2, -2) + "}") }}
          />
        );
      }
      if (p.startsWith("$$")) {
        return (
          <span
            key={i}
            className="block my-2 overflow-x-auto"
            dangerouslySetInnerHTML={{ __html: renderTex(p.slice(2, -2), true) }}
          />
        );
      }
      if (p.startsWith("$")) {
        return (
          <span key={i} dangerouslySetInnerHTML={{ __html: renderTex(p.slice(1, -1)) }} />
        );
      }
      if (p.startsWith("**")) {
        return (
          <strong key={i} className="font-semibold text-slate-900">
            {p.slice(2, -2)}
          </strong>
        );
      }
      return <Fragment key={i}>{p}</Fragment>;
    });
  }, [text]);
  return <span className={className}>{nodes}</span>;
}
