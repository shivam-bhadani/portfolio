import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cx("bg-selected", className)} />;
}

export function SkeletonGroup({ label = "Loading…", className, children }: { label?: string; className?: string; children: ReactNode }) {
  return (
    <div role="status" className={cx("flex flex-col gap-2", className)}>
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}
