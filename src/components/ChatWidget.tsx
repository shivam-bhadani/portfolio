"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Faq } from "@/lib/chat/faq";
import { cx } from "@/lib/cx";
import { openChatEvent } from "@/lib/events";

type Message = { role: "user" | "assistant"; content: string; error?: boolean };

const maxLength = 500;
const maxTurns = 8;
const teaserKey = "chat-teaser-dismissed";

function Linkified({ text }: { text: string }) {
  return text.split(/(https?:\/\/[^\s)]*[^\s).,;:!?'"])/g).map((part, index) =>
    /^https?:\/\//.test(part) ? (
      <a key={index} href={part} target="_blank" rel="noopener noreferrer" className="break-all text-link underline">
        {part}
      </a>
    ) : (
      part
    ),
  );
}

function BotFace({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <path d="M16 3.5v3.5" className="stroke-current" strokeWidth="1.75" strokeLinecap="round" />
      <circle cx="16" cy="3.5" r="1.75" className="fill-current" />
      <rect x="5" y="8.5" width="22" height="17" rx="7" className="fill-current" />
      <rect x="8.5" y="12" width="15" height="10" rx="5" className="fill-paper" />
      <circle cx="13" cy="17" r="1.75" className="fill-current" />
      <circle cx="19" cy="17" r="1.75" className="fill-current" />
      <path d="M3 15v4M29 15v4" className="stroke-current" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function Avatar({ size, online = false }: { size: "sm" | "md" | "lg"; online?: boolean }) {
  return (
    <span
      className={cx(
        "relative inline-flex shrink-0 items-center justify-center rounded-full bg-ink text-paper",
        size === "sm" && "size-7",
        size === "md" && "size-10",
        size === "lg" && "size-12 sm:size-14",
      )}
    >
      <BotFace className={cx(size === "sm" ? "size-4.5" : size === "md" ? "size-6" : "size-7 sm:size-8")} />
      {online ? (
        <span
          className={cx(
            "absolute right-0 bottom-0 rounded-full bg-pass ring-2 ring-paper",
            size === "lg" ? "size-3 sm:size-3.5" : "size-2.5",
          )}
        />
      ) : null}
    </span>
  );
}

function Typing() {
  return (
    <span className="flex items-center gap-1 py-1.5" aria-label="Typing">
      {[0, 150, 300].map((delay) => (
        <span
          key={delay}
          className="size-1.5 animate-bounce rounded-full bg-faint"
          style={{ animationDelay: `${delay}ms` }}
        />
      ))}
    </span>
  );
}

export function ChatWidget({ faqs }: { faqs: Faq[] }) {
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(false);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem(teaserKey) === "1";
    } catch {}
    if (dismissed) return;
    const timer = setTimeout(() => setTeaser(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    function onOpen() {
      try {
        sessionStorage.setItem(teaserKey, "1");
      } catch {}
      setTeaser(false);
      setOpen(true);
    }
    window.addEventListener(openChatEvent, onOpen);
    return () => window.removeEventListener(openChatEvent, onOpen);
  }, []);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (open) {
      field.current?.focus();
      return;
    }
    if (restoreFocus.current) {
      restoreFocus.current = false;
      launcher.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      if (document.querySelector("dialog[open]")) return;
      closeChat();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function closeChat() {
    restoreFocus.current = true;
    setOpen(false);
  }

  function dismissTeaser() {
    setTeaser(false);
    try {
      sessionStorage.setItem(teaserKey, "1");
    } catch {}
  }

  function openChat() {
    dismissTeaser();
    setOpen(true);
  }

  const used = messages.filter((message) => message.role === "user").length;
  const exhausted = used >= maxTurns;

  function askFaq(faq: Faq) {
    setMessages((current) => [
      ...current,
      { role: "user", content: faq.question },
      { role: "assistant", content: faq.answer },
    ]);
  }

  async function send(event: FormEvent) {
    event.preventDefault();
    const question = input.trim();
    if (!question || busy || exhausted) return;
    const history: Message[] = [...messages, { role: "user", content: question }];
    const sent = history
      .filter((message, index) => !message.error && !history[index + 1]?.error)
      .map(({ role, content }) => ({ role, content }));
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);

    function write(content: string, error = false) {
      setMessages((current) => [...current.slice(0, -1), { role: "assistant", content, error }]);
    }

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: sent }),
      });
      if (!response.ok) {
        write((await response.text()) || "Something went wrong. Try again, or use the contact page.", true);
        return;
      }
      if (!response.body) throw new Error();
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let answer = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        write(answer);
      }
      if (!answer) write("Sorry, no answer came back. Try again, or use the contact page.", true);
    } catch {
      write("Something went wrong. Try again, or use the contact page.", true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed right-4 bottom-[max(16px,env(safe-area-inset-bottom))] z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {open ? (
        <section
          aria-label="Chat with Shivam's AI assistant"
          className="flex h-[min(600px,calc(100dvh-112px))] w-[min(380px,calc(100vw-32px))] animate-toast-in flex-col overflow-hidden rounded-float border border-rule bg-paper shadow-float"
        >
          <header className="flex items-center gap-3 border-b border-rule bg-wash px-4 py-3.5">
            <Avatar size="md" online />
            <div className="min-w-0 flex-1">
              <p className="text-base font-semibold">Shivam’s AI assistant</p>
              <p className="flex items-center gap-1.5 text-xs text-muted">
                <span className="size-1.5 rounded-full bg-pass" />
                Online · answers from this site
              </p>
            </div>
            <button
              type="button"
              onClick={closeChat}
              className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-muted hover:bg-selected hover:text-ink"
            >
              <span className="sr-only">Close chat</span>
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-none stroke-current stroke-2 [stroke-linecap:round]">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </header>

          <div ref={log} aria-live="polite" className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 py-5 text-sm">
            {messages.length === 0 ? (
              <div className="flex flex-1 flex-col">
                <div className="flex flex-col items-center gap-3 pt-4 pb-6 text-center">
                  <Avatar size="lg" />
                  <div>
                    <p className="text-md font-semibold">Hi, I’m Shivam’s assistant</p>
                    <p className="mx-auto mt-1 max-w-[30ch] text-muted">
                      Ask about Shivam’s work, experience, skills or competitive programming.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  {faqs.map((faq) => (
                    <button
                      key={faq.question}
                      type="button"
                      onClick={() => askFaq(faq)}
                      className="group/faq flex cursor-pointer items-center justify-between gap-3 rounded-card border border-rule px-3.5 py-2.5 text-left text-sm transition-colors hover:border-control hover:bg-wash"
                    >
                      {faq.question}
                      <span aria-hidden="true" className="text-faint transition-transform group-hover/faq:translate-x-0.5 group-hover/faq:text-ink">
                        →
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
            {messages.map((message, index) =>
              message.role === "user" ? (
                <p
                  key={index}
                  className="max-w-[80%] self-end rounded-[18px] rounded-br-[6px] bg-ink px-3.5 py-2 whitespace-pre-wrap text-paper"
                >
                  {message.content}
                </p>
              ) : (
                <div key={index} className="flex max-w-[88%] items-end gap-2 self-start">
                  <Avatar size="sm" />
                  <p className="min-w-0 rounded-[18px] rounded-bl-[6px] bg-wash px-3.5 py-2 whitespace-pre-wrap">
                    {message.content ? <Linkified text={message.content} /> : <Typing />}
                  </p>
                </div>
              ),
            )}
          </div>

          {messages.length > 0 ? (
            <div className="flex gap-1.5 overflow-x-auto px-4 pb-2 [scrollbar-width:none]">
              {faqs.map((faq) => (
                <button
                  key={faq.question}
                  type="button"
                  onClick={() => askFaq(faq)}
                  disabled={busy}
                  className="shrink-0 cursor-pointer rounded-full border border-rule px-3 py-1 text-xs text-ink-soft transition-colors hover:border-control hover:bg-wash disabled:cursor-not-allowed disabled:text-disabled"
                >
                  {faq.question}
                </button>
              ))}
            </div>
          ) : null}

          <div className="border-t border-rule px-3 pt-3 pb-2">
            <form
              onSubmit={send}
              className="flex items-center gap-2 rounded-full border border-control bg-paper py-1 pr-1 pl-4 transition-colors focus-within:border-ink focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-link"
            >
              <label htmlFor="chat-input" className="sr-only">
                Your question
              </label>
              <input
                ref={field}
                id="chat-input"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                maxLength={maxLength}
                disabled={busy || exhausted}
                placeholder={exhausted ? "Chat limit reached" : "Ask me anything…"}
                autoComplete="off"
                className="h-8 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-faint disabled:text-disabled"
              />
              <button
                type="submit"
                disabled={busy || exhausted || !input.trim()}
                className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-ink text-paper transition-opacity hover:bg-ink-soft disabled:cursor-not-allowed disabled:opacity-30"
              >
                <span className="sr-only">Send</span>
                <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]">
                  <path d="M12 19V5M5 12l7-7 7 7" />
                </svg>
              </button>
            </form>
            <p className="mt-1.5 text-center text-[11px] text-faint">AI can make mistakes.</p>
          </div>
        </section>
      ) : null}

      {!open ? (
        <div className="relative">
          {teaser ? (
            <div className="absolute right-0 bottom-full mb-3 w-max max-w-[min(232px,calc(100vw-32px))] animate-toast-in rounded-float border border-rule bg-paper py-2 pr-7 pl-3 text-sm shadow-float">
              <button type="button" onClick={openChat} className="cursor-pointer text-left leading-snug">
                <span className="font-medium">Hi there!</span> Ask me anything about Shivam.
              </button>
              <button
                type="button"
                onClick={dismissTeaser}
                className="absolute top-1 right-1 inline-flex size-6 cursor-pointer items-center justify-center rounded-full text-faint hover:bg-selected hover:text-ink"
              >
                <span className="sr-only">Dismiss</span>
                <span aria-hidden="true" className="text-xs">✕</span>
              </button>
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 right-5 size-3 rotate-45 border-r border-b border-rule bg-paper sm:right-6"
              />
            </div>
          ) : null}
          <button
            type="button"
            ref={launcher}
            aria-expanded={false}
            onClick={openChat}
            className="group/bot relative cursor-pointer rounded-full shadow-float transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <span className="sr-only">Open chat with Shivam’s AI assistant</span>
            <Avatar size="lg" online />
          </button>
        </div>
      ) : null}
    </div>
  );
}
