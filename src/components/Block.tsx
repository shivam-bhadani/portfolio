import { useId, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cx } from "@/lib/cx";

type BlockProps = Omit<ComponentPropsWithoutRef<"section">, "title"> & {
  title: ReactNode;
  meta?: ReactNode;
};

export function Block({ title, meta, className, children, ...props }: BlockProps) {
  const headingId = useId();
  return (
    <section aria-labelledby={headingId} className={cx("min-w-0 overflow-hidden rounded-card border border-rule", className)} {...props}>
      <div className="flex h-9 items-center justify-between gap-3 border-b border-rule bg-wash px-3">
        <h2 id={headingId} className="m-0 truncate text-sm font-semibold">
          {title}
        </h2>
        {meta ? <span className="shrink-0 text-xs text-muted">{meta}</span> : null}
      </div>
      {children}
    </section>
  );
}
