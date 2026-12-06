import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx } from "@/lib/cx";

type TableProps = ComponentPropsWithoutRef<"table"> & { caption?: ReactNode };

export function Table({ caption, className, children, ...props }: TableProps) {
  return (
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={typeof caption === "string" ? caption : "Table"}>
      <table
        className={cx("w-full border-collapse [&_tbody_tr:last-child_td]:border-b-0", className)}
        {...props}
      >
        {caption ? <caption className="py-2.5 text-left text-sm text-muted">{caption}</caption> : null}
        {children}
      </table>
    </div>
  );
}

type Align = { align?: "left" | "right" };

export function Th({ align = "left", className, ...props }: Align & ComponentPropsWithoutRef<"th">) {
  return (
    <th
      scope="col"
      className={cx(
        "border-b border-ink px-3 py-1.5 text-xs font-medium text-muted",
        align === "right" ? "text-right tabular-nums" : "text-left",
        className,
      )}
      {...props}
    />
  );
}

export function Td({ align = "left", className, ...props }: Align & ComponentPropsWithoutRef<"td">) {
  return (
    <td
      className={cx(
        "border-b border-rule px-3 py-1.75 align-top wrap-break-word",
        align === "right" && "text-right tabular-nums",
        className,
      )}
      {...props}
    />
  );
}
