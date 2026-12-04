"use client";

import Link from "next/link";
import { useSyncExternalStore, type MouseEvent } from "react";
import type { PostMeta } from "@/lib/posts";
import { topicSlug, type Topic } from "@/lib/topics";
import { Button } from "./Button";

const listId = "all-posts";
const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("popstate", onChange);
  };
}

function readParam() {
  return new URLSearchParams(window.location.search).get("topic");
}

function pick(topic?: Topic) {
  const params = new URLSearchParams(window.location.search);
  if (topic) params.set("topic", topicSlug(topic));
  else params.delete("topic");
  const query = params.toString();
  window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
  listeners.forEach((listener) => listener());
}

function useActiveTopic(topics: Topic[]) {
  const param = useSyncExternalStore(subscribe, readParam, () => null);
  return topics.find((topic) => topicSlug(topic) === param);
}

export type TopicInfo = { topic: Topic; summary: string; count: number };

export function TopicPanel({ items }: { items: TopicInfo[] }) {
  const active = useActiveTopic(items.map((item) => item.topic));

  function choose(event: MouseEvent<HTMLAnchorElement>, topic: Topic) {
    event.preventDefault();
    pick(topic);
    document.getElementById(listId)?.scrollIntoView({ block: "start" });
  }

  return (
    <ul>
      {items.map((item) => (
        <li key={item.topic} className="border-b border-rule last:border-b-0">
          <a
            href={`?topic=${topicSlug(item.topic)}#${listId}`}
            onClick={(event) => choose(event, item.topic)}
            aria-current={item.topic === active ? "true" : undefined}
            className="group/topic flex items-start gap-3 px-3 py-2.5 text-ink hover:bg-wash hover:text-ink hover:no-underline aria-[current=true]:bg-selected"
          >
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="text-sm font-semibold group-hover/topic:underline">{item.topic}</span>
              <span className="text-xs text-muted">{item.summary}</span>
            </span>
            <span className="shrink-0 font-mono text-xs text-muted tabular-nums">{item.count}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function GuideList({ posts, items }: { posts: PostMeta[]; items: TopicInfo[] }) {
  const active = useActiveTopic(items.map((item) => item.topic));
  const groups = items.filter((item) => !active || item.topic === active);
  const shown = active ? posts.filter((post) => post.topic === active).length : posts.length;

  const filters: Array<{ label: string; topic?: Topic; count: number }> = [
    { label: "All", count: posts.length },
    ...items.map((item) => ({ label: item.topic, topic: item.topic, count: item.count })),
  ];

  return (
    <div id={listId} className="scroll-mt-4">
      <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <Button key={filter.label} aria-pressed={filter.topic === active} onClick={() => pick(filter.topic)}>
            {filter.label} <span className="text-xs text-muted tabular-nums">{filter.count}</span>
          </Button>
        ))}
      </div>
      <p aria-live="polite" className="mt-4 text-sm text-muted">
        Showing {shown} of {posts.length} posts
      </p>
      <div className="mt-6 flex flex-col gap-7">
        {groups.map((group) => (
          <section key={group.topic} aria-labelledby={`topic-${topicSlug(group.topic)}`}>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 border-b border-ink pb-2">
              <h3 id={`topic-${topicSlug(group.topic)}`} className="text-md font-semibold">
                {group.topic}
              </h3>
              <span className="font-mono text-xs text-muted tabular-nums">
                {group.count} {group.count === 1 ? "post" : "posts"}
              </span>
              <p className="w-full text-sm text-muted sm:ml-auto sm:w-auto">{group.summary}</p>
            </div>
            <ol>
              {posts
                .filter((post) => post.topic === group.topic)
                .map((post) => (
                  <li
                    key={post.slug}
                    className="grid grid-cols-[2rem_1fr_auto] gap-x-3 border-b border-rule py-2.5 last:border-b-0"
                  >
                    <span className="pt-px text-right font-mono text-xs leading-6 text-muted tabular-nums">
                      {String(post.order).padStart(2, "0")}
                    </span>
                    <span className="min-w-0">
                      <Link href={`/student-guide/${post.slug}`} className="font-medium">
                        {post.title}
                      </Link>
                      <span className="mt-0.5 block text-sm text-muted sm:line-clamp-1">
                        {post.description}
                      </span>
                    </span>
                    <span className="text-sm leading-6 whitespace-nowrap text-muted tabular-nums">
                      {post.readMinutes} min
                    </span>
                  </li>
                ))}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
