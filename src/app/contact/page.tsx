import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Block } from "@/components/Block";
import { ButtonLink } from "@/components/Button";
import { CopyButton } from "@/components/CopyButton";
import { ExternalLink } from "@/components/ExternalLink";
import { LocalTime } from "@/components/LocalTime";
import { Notice } from "@/components/Notice";
import { PageShell } from "@/components/PageShell";
import { SocialIcon, type SocialName } from "@/components/SocialIcons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Hiring? Reach Shivam Bhadani, Software Development Engineer 2 at Zomato and IIT Kanpur graduate, by email, LinkedIn or X.",
  alternates: { canonical: "/contact" },
};

const facts: Array<{ label: string; value: ReactNode }> = [
  { label: "Role", value: "Software Development Engineer 2 at Zomato" },
  { label: "Works across", value: "Backend, frontend, infrastructure and AI" },
  { label: "Education", value: "IIT Kanpur" },
  { label: "Codeforces", value: "Expert" },
  { label: "Based in", value: "Gurugram, India" },
  { label: "Local time", value: <LocalTime timeZone="Asia/Kolkata" fallback="IST" /> },
];

const messageChannels: Array<{ name: SocialName; action: string; handle: string; href: string }> = [
  { name: "linkedin", action: "Message on LinkedIn", handle: "in/shivambhadani", href: site.linkedin },
  { name: "x", action: "DM on X", handle: "@shivambhadani_", href: site.x },
];

const firstMessage: Array<{ title: string; body: string }> = [
  { title: "Role and level", body: "The title, the level, and the team it sits in." },
  { title: "The problem", body: "What the team is building, and where I’d fit in." },
  { title: "Location and timeline", body: "Office, hybrid or remote, and when you’re hoping to fill it." },
];

const elsewhere: Array<{ name: SocialName; label: string; handle: string; href: string; purpose: string }> = [
  { name: "github", label: "GitHub", handle: "shivam-bhadani", href: site.github, purpose: "Code and side projects." },
  {
    name: "instagram",
    label: "Instagram",
    handle: "@shivambhadani_",
    href: site.instagram,
    purpose: "Life away from the screen.",
  },
];

function SectionHeading({ id, title, meta }: { id: string; title: string; meta?: string }) {
  return (
    <div className="mb-3.5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
      <h2 id={id} className="text-lg font-semibold">
        {title}
      </h2>
      {meta ? <p className="text-muted">{meta}</p> : null}
    </div>
  );
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    >
      <rect x="3" y="5" width="18" height="14" />
      <path d="m3 6 9 7 9-7" />
    </svg>
  );
}

export default function ContactPage() {
  return (
    <PageShell current="contact">
      <div className="flex flex-wrap items-start gap-x-12 gap-y-8 border-b border-rule pb-9">
        <div className="min-w-0 flex-[999_1_560px]">
          <p className="font-mono text-xs font-medium tracking-wide text-muted uppercase">Contact · Hiring</p>
          <h1 className="mt-2 max-w-[32ch] text-2xl font-semibold">Hiring? I’d like to hear about it.</h1>
          <p className="mt-5 max-w-prose text-md">
            I’m a Software Development Engineer 2 at Zomato, working across backend, frontend, infrastructure and AI.
            If you’re hiring for a role where that range helps, reach me by email, on LinkedIn or on X.
          </p>

          <Block title="Reach me for hiring" meta="Email, LinkedIn or X" className="mt-7">
            <div className="flex flex-col gap-3 p-4 sm:p-5">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <MailIcon className="size-4.5 shrink-0 text-ink-soft" />
                <span className="font-semibold">Email</span>
                <span className="border border-rule bg-wash px-1.5 font-mono text-xs leading-5 font-medium tracking-wide text-muted uppercase">
                  Best for work
                </span>
              </div>
              <a
                href={`mailto:${site.email}`}
                translate="no"
                className="w-fit max-w-full font-mono text-md font-medium wrap-anywhere sm:text-lg"
              >
                {site.email}
              </a>
              <div className="flex flex-wrap gap-2">
                <ButtonLink href={`mailto:${site.email}`} variant="primary" size="md">
                  Email me
                </ButtonLink>
                <CopyButton
                  value={site.email}
                  label="Copy email"
                  copiedMessage="Email address is on your clipboard."
                  size="md"
                />
              </div>
            </div>
            <ul className="grid gap-px border-t border-rule bg-rule sm:grid-cols-2">
              {messageChannels.map((channel) => (
                <li key={channel.name} className="flex bg-paper">
                  <ExternalLink
                    href={channel.href}
                    className="group/tile flex w-full items-center gap-3 px-4 py-3.5 text-ink hover:bg-wash hover:text-ink hover:no-underline sm:px-5"
                  >
                    <SocialIcon name={channel.name} className="size-5 shrink-0 text-ink-soft" />
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="font-semibold">{channel.action}</span>
                      <span translate="no" className="font-mono text-sm text-muted">
                        {channel.handle}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-muted transition-transform group-hover/tile:translate-x-0.5 group-hover/tile:-translate-y-0.5 group-hover/tile:text-ink"
                    >
                      ↗
                    </span>
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </Block>
        </div>

        <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-3">
          <Block title="At a glance">
            <dl className="text-sm">
              {facts.map((fact) => (
                <div key={fact.label} className="flex gap-4 border-b border-rule px-3 py-2.5 last:border-b-0">
                  <dt className="w-24 shrink-0 text-muted">{fact.label}</dt>
                  <dd className="min-w-0 font-medium">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Block>
          <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
            <Link href="/experience">
              See my experience <span aria-hidden="true">→</span>
            </Link>
            <Link href="/about">
              More about me <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>

      <section aria-labelledby="message-title" className="mt-9">
        <SectionHeading
          id="message-title"
          title="What helps in a first message"
          meta="A little context gets a faster, better reply."
        />
        <ol className="grid border-t border-ink sm:grid-cols-3">
          {firstMessage.map((item, index) => (
            <li
              key={item.title}
              className="flex flex-col gap-1.5 border-b border-rule py-4 sm:border-b-0 sm:pr-5 sm:not-first:border-l sm:not-first:pl-5"
            >
              <span aria-hidden="true" className="font-mono text-xs text-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-md font-semibold">{item.title}</h3>
              <p className="text-sm text-muted">{item.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="elsewhere-title" className="mt-10">
        <SectionHeading id="elsewhere-title" title="Elsewhere" />
        <ul className="grid gap-px border border-rule bg-rule sm:grid-cols-2">
          {elsewhere.map((channel) => (
            <li key={channel.name} className="flex bg-paper">
              <ExternalLink
                href={channel.href}
                className="group/card flex w-full items-center gap-4 p-4 text-ink hover:bg-wash hover:text-ink hover:no-underline"
              >
                <SocialIcon name={channel.name} className="size-5 shrink-0 text-ink-soft" />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="font-semibold">
                    {channel.label}{" "}
                    <span translate="no" className="font-mono text-sm font-normal text-link group-hover/card:underline">
                      {channel.handle}
                    </span>
                  </span>
                  <span className="text-sm text-muted">{channel.purpose}</span>
                </span>
                <span aria-hidden="true" className="text-muted group-hover/card:text-ink">
                  ↗
                </span>
              </ExternalLink>
            </li>
          ))}
        </ul>
      </section>

      <Notice label="Student?" className="mt-8">
        For placement prep, the <Link href="/student-guide">student guide</Link> may already answer your question. If
        not, DM me on X.
      </Notice>
    </PageShell>
  );
}
