import { getAllPosts, getPost } from "@/lib/posts";
import { nav, site } from "@/lib/site";

export type CommandAction = "copy-email" | "open-chat" | "toggle-theme";

export type Command = {
  id: string;
  group: "Recent" | "Pages" | "Actions" | "Student guide" | "In content" | "Links";
  label: string;
  hint?: string;
  keywords?: string;
  headings?: string;
  snippet?: string;
} & ({ href: string; external?: boolean } | { action: CommandAction });

export function commands(): Command[] {
  return [
    ...nav.map((item): Command => ({ id: `page-${item.key}`, group: "Pages", label: item.label, href: item.href })),
    { id: "action-chat", group: "Actions", label: "Ask the AI assistant", keywords: "chat bot question", action: "open-chat" },
    { id: "action-email", group: "Actions", label: "Copy email address", hint: site.email, keywords: "contact mail", action: "copy-email" },
    { id: "action-resume", group: "Actions", label: "Open resume", keywords: "cv pdf", href: site.resume, external: true },
    { id: "action-support", group: "Actions", label: "Buy me a coffee", keywords: "support donate tip upi sponsor", href: "/support" },
    { id: "action-theme", group: "Actions", label: "Toggle dark mode", keywords: "theme light dark", action: "toggle-theme" },
    ...getAllPosts().map(
      (post): Command => ({
        id: `post-${post.slug}`,
        group: "Student guide",
        label: post.title,
        hint: post.topic,
        keywords: post.description,
        headings: getPost(post.slug)?.toc.map((entry) => entry.text).join(" · "),
        href: `/student-guide/${post.slug}`,
      }),
    ),
    { id: "link-linkedin", group: "Links", label: "LinkedIn", href: site.linkedin, external: true },
    { id: "link-github", group: "Links", label: "GitHub", href: site.github, external: true },
    { id: "link-x", group: "Links", label: "X", href: site.x, external: true },
    { id: "link-medium", group: "Links", label: "Articles on Medium", keywords: "blog", href: site.medium, external: true },
  ];
}
