/// <reference types="vite/client" />

interface Window {
  /** Hook kiểm thử: cho phép thay thế thao tác tải lại trang */
  __APP_RELOAD__?: () => void;
}
