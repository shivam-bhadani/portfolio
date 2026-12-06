"use client";

import { useSyncExternalStore } from "react";
import { openSearchEvent, prefetchSearchEvent } from "@/lib/events";

function subscribe() {
  return () => {};
}

export function SearchButton() {
  const mac = useSyncExternalStore(
    subscribe,
    () => /mac|iphone|ipad/i.test(navigator.userAgent),
    () => true,
  );

  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(openSearchEvent))}
      onPointerEnter={() => window.dispatchEvent(new Event(prefetchSearchEvent))}
      onFocus={() => window.dispatchEvent(new Event(prefetchSearchEvent))}
      className="inline-flex h-8 cursor-pointer items-center gap-2 rounded-full border border-rule px-3 text-sm sm:pr-1.5 text-muted transition-colors hover:border-control hover:text-ink"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-none stroke-current stroke-[1.75] [stroke-linecap:round]">
        <circle cx="11" cy="11" r="6.5" />
        <path d="M16 16l4 4" />
      </svg>
      Search
      <kbd className="hidden rounded-full bg-wash px-2 py-0.5 font-mono text-xs sm:inline">{mac ? "⌘K" : "Ctrl K"}</kbd>
    </button>
  );
}
