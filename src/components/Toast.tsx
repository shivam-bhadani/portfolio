import type { ReactNode } from "react";

export type ToastState = { status: "pass" | "fail"; title: string; message: ReactNode } | null;

export function ToastRegion({ toast }: { toast: ToastState }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed bottom-[max(24px,env(safe-area-inset-bottom))] left-1/2 z-50 w-max max-w-[calc(100vw-32px)] -translate-x-1/2"
    >
      {toast ? (
        <div className="animate-toast-in rounded-float border border-rule bg-paper px-3.5 py-2.5 text-sm shadow-float">
          <span className={toast.status === "pass" ? "font-medium text-pass" : "font-medium text-fail"}>
            {toast.status === "pass" ? "✓" : "✗"} {toast.title}
          </span>{" "}
          {toast.message}
        </div>
      ) : null}
    </div>
  );
}
