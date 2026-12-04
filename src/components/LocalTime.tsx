"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  const timer = window.setInterval(onChange, 15000);
  return () => window.clearInterval(timer);
}

export function LocalTime({ timeZone, fallback }: { timeZone: string; fallback: string }) {
  const time = useSyncExternalStore(
    subscribe,
    () =>
      new Intl.DateTimeFormat("en-IN", { timeZone, hour: "2-digit", minute: "2-digit", hour12: true }).format(
        new Date(),
      ),
    () => null,
  );
  return <span className="tabular-nums">{time ?? fallback}</span>;
}
