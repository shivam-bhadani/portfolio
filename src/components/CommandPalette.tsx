"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import type { Command } from "@/lib/commands";
import { cx } from "@/lib/cx";
import { openChatEvent, openSearchEvent, prefetchSearchEvent } from "@/lib/events";
import type { SearchEntry } from "@/lib/searchIndex";
import { hasTerms, highlight, index as indexFields, rankAll, snippet, type Indexed } from "@/lib/search";
import { site } from "@/lib/site";
import { toggleTheme } from "@/lib/theme";
import { ToastRegion, type ToastState } from "./Toast";

const groups: Command["group"][] = ["Recent", "Pages", "Actions", "Student guide", "In content", "Links"];
const recentKey = "search-recent";
const maxRecent = 4;
const maxSectionResults = 6;

function readRecent(): string[] {
  try {
    const value = JSON.parse(localStorage.getItem(recentKey) ?? "[]");
    return Array.isArray(value) ? value.filter((id): id is string => typeof id === "string") : [];
  } catch {
    return [];
  }
}

function remember(id: string) {
  try {
    localStorage.setItem(recentKey, JSON.stringify([id, ...readRecent().filter((other) => other !== id)].slice(0, maxRecent)));
  } catch {}
}

type LoadedSections = { sections: SearchEntry[]; indexed: Indexed[] };

function Highlighted({ text, query }: { text: string; query: string }) {
  return highlight(text, query).map((part, index) =>
    part.match ? (
      <mark key={index} className="rounded-[3px] bg-transparent font-semibold text-ink underline decoration-control underline-offset-2">
        {part.text}
      </mark>
    ) : (
      part.text
    ),
  );
}

export function CommandPalette({ commands }: { commands: Command[] }) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState<ToastState>(null);
  const [recent, setRecent] = useState<string[]>([]);
  const [content, setContent] = useState<LoadedSections | null>(null);
  const loading = useRef(false);

  const indexed = useMemo(
    () =>
      commands.map((command) =>
        indexFields([
          { text: command.label, weight: 3 },
          { text: command.hint ?? "", weight: 1.5 },
          { text: command.keywords ?? "", weight: 1 },
          { text: command.headings ?? "", weight: 1 },
          { text: command.group, weight: 0.5 },
        ]),
      ),
    [commands],
  );

  const results = useMemo(() => {
    if (!hasTerms(query)) {
      const byId = new Map(commands.map((command) => [command.id, command]));
      const recents = recent
        .map((id) => byId.get(id))
        .filter((command): command is Command => !!command)
        .map((command): Command => ({ ...command, id: `recent-${command.id}`, group: "Recent" }));
      const rest = [...commands].sort(
        (a, b) => groups.indexOf(a.group) - groups.indexOf(b.group) || commands.indexOf(a) - commands.indexOf(b),
      );
      return [...recents, ...rest];
    }
    const ranked = rankAll(commands, indexed, query).map((entry) => ({ item: entry.item, score: entry.score }));
    const top = ranked[0]?.score ?? 0;
    const seen = new Set<string>();
    const sectionHits = content
      ? rankAll(content.sections, content.indexed, query, 0.5)
          .filter((entry) => {
            const key = entry.item.href;
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
          })
          .slice(0, maxSectionResults)
          .map(
            (entry): Command => ({
              id: `section-${entry.item.href}`,
              group: "In content",
              label: entry.item.heading ?? entry.item.title,
              hint: entry.item.heading ? entry.item.title : undefined,
              snippet: snippet(entry.item.text, query),
              href: entry.item.href,
            }),
          )
      : [];
    const strong = ranked.filter((entry) => entry.score >= top * 0.35).map((entry) => entry.item);
    return [...strong, ...sectionHits];
  }, [commands, indexed, query, recent, content]);

  const loadContent = useCallback(async () => {
    if (loading.current) return;
    loading.current = true;
    try {
      const response = await fetch("/search-index.json");
      if (!response.ok) throw new Error();
      const sections: SearchEntry[] = await response.json();
      setContent({
        sections,
        indexed: sections.map((section) =>
          indexFields([
            { text: section.heading ?? "", weight: 1.2 },
            { text: section.title, weight: 0.6 },
            { text: section.text, weight: 0.5, fuzzy: false },
          ]),
        ),
      });
    } catch {
      loading.current = false;
    }
  }, []);

  const open = useCallback(() => {
    if (dialog.current?.open) return;
    setQuery("");
    setActive(0);
    setRecent(readRecent());
    loadContent();
    dialog.current?.showModal();
    field.current?.focus();
  }, [loadContent]);

  function close() {
    dialog.current?.close();
  }

  useEffect(() => {
    function onKey(event: globalThis.KeyboardEvent) {
      if (event.key === "Meta" || event.key === "Control") loadContent();
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialog.current?.open) close();
        else open();
      }
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener(openSearchEvent, open);
    window.addEventListener(prefetchSearchEvent, loadContent);
    return () => {
      window.removeEventListener(prefetchSearchEvent, loadContent);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(openSearchEvent, open);
    };
  }, [open, loadContent]);

  useEffect(() => {
    list.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(timer);
  }, [toast]);

  async function run(command: Command) {
    close();
    if (command.group !== "In content") remember(command.id.replace(/^recent-/, ""));
    if ("href" in command) {
      if (command.external) window.open(command.href, "_blank", "noopener,noreferrer");
      else router.push(command.href);
      return;
    }
    if (command.action === "toggle-theme") toggleTheme();
    if (command.action === "open-chat") window.dispatchEvent(new Event(openChatEvent));
    if (command.action === "copy-email") {
      try {
        await navigator.clipboard.writeText(site.email);
        setToast({ status: "pass", title: "Copied", message: site.email });
      } catch {
        setToast({ status: "fail", title: "Couldn’t copy", message: site.email });
      }
    }
  }

  function onInputKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((index) => (results.length ? (index + 1) % results.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((index) => (results.length ? (index - 1 + results.length) % results.length : 0));
    } else if (event.key === "Enter" && results[active]) {
      event.preventDefault();
      run(results[active]);
    }
  }

  return (
    <>
      <dialog
        ref={dialog}
        aria-label="Search the site"
        onClick={(event) => event.target === dialog.current && close()}
        className="m-auto mt-[12vh] w-[min(560px,calc(100vw-32px))] max-w-none overflow-hidden rounded-float border border-rule bg-paper p-0 text-ink shadow-float backdrop:bg-black/40 backdrop:backdrop-blur-[2px] open:animate-toast-in"
      >
        <div className="flex items-center gap-3 border-b border-rule px-4">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4.5 shrink-0 fill-none stroke-current stroke-[1.75] text-muted [stroke-linecap:round]">
            <circle cx="11" cy="11" r="6.5" />
            <path d="M16 16l4 4" />
          </svg>
          <input
            ref={field}
            role="combobox"
            aria-expanded="true"
            aria-controls="command-list"
            aria-activedescendant={results[active] ? `command-${results[active].id}` : undefined}
            aria-autocomplete="list"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={onInputKey}
            placeholder="Search pages, posts and actions…"
            autoComplete="off"
            spellCheck={false}
            className="h-13 min-w-0 flex-1 bg-transparent text-md outline-none placeholder:text-faint"
          />
        </div>

        <p role="status" aria-live="polite" className="sr-only">
          {hasTerms(query) ? `${results.length} ${results.length === 1 ? "result" : "results"}` : ""}
        </p>

        <ul ref={list} id="command-list" role="listbox" aria-label="Results" className="max-h-[min(400px,60vh)] overflow-y-auto p-2">
          {results.length === 0 ? (
            <li className="flex flex-col items-center gap-3 px-3 py-8 text-center text-sm text-muted">
              No results for “{query}”
              <button
                type="button"
                onClick={() => {
                  close();
                  window.dispatchEvent(new Event(openChatEvent));
                }}
                className="cursor-pointer rounded-control border border-rule px-3 py-1.5 text-ink hover:border-control hover:bg-wash"
              >
                Ask the AI assistant instead
              </button>
            </li>
          ) : null}
          {results.map((command, index) => {
            const searching = hasTerms(query);
            const heading =
              command.group !== results[index - 1]?.group && (!searching || command.group === "In content")
                ? command.group
                : undefined;
            return (
              <li key={command.id} role="presentation">
                {heading ? (
                  <p role="presentation" className="px-3 pt-3 pb-1.5 font-mono text-xs tracking-wide text-muted uppercase first:pt-1">
                    {heading}
                  </p>
                ) : null}
                <div
                  id={`command-${command.id}`}
                  role="option"
                  aria-selected={index === active}
                  data-index={index}
                  onMouseMove={() => setActive(index)}
                  onClick={() => run(command)}
                  className={cx(
                    "flex cursor-pointer items-center justify-between gap-4 rounded-control px-3 py-2 text-sm",
                    index === active && "bg-selected",
                  )}
                >
                  <span className="flex min-w-0 flex-col">
                    <span className="truncate">
                      <Highlighted text={command.label} query={query} />
                    </span>
                    {command.snippet ? (
                      <span className="mt-0.5 line-clamp-2 text-xs text-muted">
                        <Highlighted text={command.snippet} query={query} />
                      </span>
                    ) : null}
                  </span>
                  <span className="flex shrink-0 items-center gap-2 self-start pt-0.5 text-xs text-muted">
                    {command.hint ? <span className="max-w-[24ch] truncate">{command.hint}</span> : null}
                    {"external" in command && command.external ? <span aria-hidden="true">↗</span> : null}
                    {index === active ? <span aria-hidden="true">↵</span> : null}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-4 border-t border-rule bg-wash px-4 py-2 text-xs text-muted">
          <span>
            <kbd className="font-mono">↑↓</kbd> to move
          </span>
          <span>
            <kbd className="font-mono">↵</kbd> to open
          </span>
          <span className="ml-auto">
            <kbd className="font-mono">esc</kbd> to close
          </span>
        </div>
      </dialog>
      <ToastRegion toast={toast} />
    </>
  );
}
