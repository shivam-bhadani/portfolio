"use client";

import { useEffect, useState } from "react";
import type { TocEntry } from "@/lib/posts";
import { cx } from "@/lib/cx";

export function PostToc({ toc }: { toc: TocEntry[] }) {
  const [active, setActive] = useState<string | undefined>(undefined);

  useEffect(() => {
    const headings = toc
      .map((entry) => document.getElementById(entry.id))
      .filter((heading): heading is HTMLElement => heading !== null);
    if (headings.length === 0) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const current = headings.find((heading) => visible.has(heading.id));
        if (current) {
          setActive(current.id);
          return;
        }
        const above = headings.filter((heading) => heading.getBoundingClientRect().top < 0);
        setActive(above.at(-1)?.id);
      },
      { rootMargin: "0px 0px -70% 0px" },
    );
    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, [toc]);

  return <TocList toc={toc} active={active} />;
}

export function TocList({ toc, active }: { toc: TocEntry[]; active?: string }) {
  return (
    <ol className="flex flex-col border-l border-rule text-sm">
      {toc.map((entry) => {
        const current = entry.id === active;
        return (
          <li key={entry.id}>
            <a
              href={`#${entry.id}`}
              aria-current={current ? "location" : undefined}
              className={cx(
                "-ml-px flex gap-2.5 border-l py-1 pl-3 hover:no-underline",
                current ? "border-ink font-medium text-ink" : "border-transparent text-muted hover:text-link",
              )}
            >
              {entry.number ? <span className="min-w-5.5 tabular-nums">{entry.number}</span> : null}
              <span>{entry.text}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}
