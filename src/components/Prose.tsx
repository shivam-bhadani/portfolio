import { cx } from "@/lib/cx";

export function Prose({ html, className }: { html: string; className?: string }) {
  return <div className={cx("post-body", className)} dangerouslySetInnerHTML={{ __html: html }} />;
}
