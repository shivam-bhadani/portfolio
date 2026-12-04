import { formatMonth } from "@/lib/dates";

export function Period({ start, end }: { start: string; end?: string }) {
  return (
    <>
      <time dateTime={start}>{formatMonth(start)}</time> – {end ? <time dateTime={end}>{formatMonth(end)}</time> : "now"}
    </>
  );
}
