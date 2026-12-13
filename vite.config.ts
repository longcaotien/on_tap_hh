import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * "Chữ ký bản dựng": mỗi lần build lại là một giá trị mới.
 * Nhúng vào <meta name="app-build"> để trang đang mở biết có bản mới mà tự tải lại.
 */
function buildTag(): string {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
}

const BUILD_TAG = buildTag();

function injectBuildTag() {
  return {
    name: "inject-app-build",
    transformIndexHtml(html: string) {
      return html.replace(
        "</head>",
        `  <meta name="app-build" content="${BUILD_TAG}" />\n  </head>`
      );
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile(), injectBuildTag()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  server: {
    host: true,
    port: 3000,
    // Cho phép mọi host (bản xem trước, GitHub Pages, tên miền riêng…)
    allowedHosts: true as const,
  },
  preview: {
    host: true,
    port: 3000,
    allowedHosts: true as const,
  },
});
