import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

export function Notice({ label = "Note.", className, children }: { label?: string; className?: string; children: ReactNode }) {
  return (
    <div role="note" className={cx("rounded-card border border-notice-rule bg-notice px-3.5 py-2.5 text-base text-notice-ink", className)}>
      <strong className="font-semibold">{label}</strong> {children}
    </div>
  );
}
