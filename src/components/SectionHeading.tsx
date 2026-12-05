import type { ReactNode } from "react";

export function SectionHeading({
  id,
  title,
  meta,
  action,
}: {
  id: string;
  title: string;
  meta?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-3.5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
      <h2 id={id} className="text-lg font-semibold">
        {title}
      </h2>
      {meta ? <p className="text-muted">{meta}</p> : null}
      {action ? <div className="ml-auto text-sm">{action}</div> : null}
    </div>
  );
}
