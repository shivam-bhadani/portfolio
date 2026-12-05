"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import type { Command } from "@/lib/commands";
import { cx } from "@/lib/cx";
import { openChatEvent, openSearchEvent } from "@/lib/events";
import { highlight, index as indexFields, rankAll } from "@/lib/search";
import { site } from "@/lib/site";
import { toggleTheme } from "@/lib/theme";
import { ToastRegion, type ToastState } from "./Toast";

const groups: Command["group"][] = ["Pages", "Actions", "Student guide", "Links"];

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
    const ranked = rankAll(commands, indexed, query);
    if (!query.trim()) {
      ranked.sort(
        (a, b) => groups.indexOf(a.item.group) - groups.indexOf(b.item.group) || a.position - b.position,
      );
    }
    return ranked.map((entry) => entry.item);
  }, [commands, indexed, query]);

  const open = useCallback(() => {
    if (dialog.current?.open) return;
    setQuery("");
    setActive(0);
    dialog.current?.showModal();
    field.current?.focus();
  }, []);

  function close() {
    dialog.current?.close();
  }

  useEffect(() => {
    function onKey(event: globalThis.KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialog.current?.open) close();
        else open();
      }
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener(openSearchEvent, open);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(openSearchEvent, open);
    };
  }, [open]);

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
        className="m-auto mt-[12vh] w-[min(560px,calc(100vw-32px))] max-w-none overflow-hidden rounded-[16px] border border-rule bg-paper p-0 text-ink shadow-float backdrop:bg-black/40 backdrop:backdrop-blur-[2px] open:animate-toast-in"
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

        <ul ref={list} id="command-list" role="listbox" aria-label="Results" className="max-h-[min(400px,60vh)] overflow-y-auto p-2">
          {results.length === 0 ? (
            <li className="px-3 py-8 text-center text-sm text-muted">No results for “{query}”</li>
          ) : null}
          {results.map((command, index) => {
            const heading = !query && command.group !== results[index - 1]?.group ? command.group : undefined;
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
                    "flex cursor-pointer items-center justify-between gap-4 rounded-[10px] px-3 py-2 text-sm",
                    index === active && "bg-selected",
                  )}
                >
                  <span className="min-w-0 truncate">
                    <Highlighted text={command.label} query={query} />
                  </span>
                  <span className="flex shrink-0 items-center gap-2 text-xs text-muted">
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
