import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

export type Fact = { label: string; value: ReactNode };

export function FactList({ facts, labelClassName }: { facts: Fact[]; labelClassName: string }) {
  return (
    <dl className="text-sm">
      {facts.map((fact) => (
        <div key={fact.label} className="flex gap-4 border-b border-rule px-3 py-2.5 last:border-b-0">
          <dt className={cx("shrink-0 text-muted", labelClassName)}>{fact.label}</dt>
          <dd className="min-w-0 font-medium">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}
