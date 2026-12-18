import type { Metadata } from "next";
import Link from "next/link";
import { Block } from "@/components/Block";
import { ButtonLink } from "@/components/Button";
import { CalendarIcon } from "@/components/CalendarIcon";
import { CopyButton } from "@/components/CopyButton";
import { ExternalLink } from "@/components/ExternalLink";
import { FactList, type Fact } from "@/components/FactList";
import { LocalTime } from "@/components/LocalTime";
import { Notice } from "@/components/Notice";
import { MailIcon } from "@/components/MailIcon";
import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";
import { SocialIcon, type SocialName } from "@/components/SocialIcons";
import { codeforces } from "@/data/competitive";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Hiring? Reach Shivam Bhadani, Software Development Engineer 2 at Zomato and IIT Kanpur graduate, by email, a call, LinkedIn or X.",
  alternates: { canonical: "/contact" },
};

const facts: Fact[] = [
  { label: "Role", value: "Software Development Engineer 2 at Zomato" },
  { label: "Works across", value: "Backend, frontend, infrastructure and AI" },
  { label: "Education", value: "IIT Kanpur" },
  { label: "Codeforces", value: codeforces.title },
  { label: "Based in", value: site.location },
  { label: "Local time", value: <LocalTime timeZone="Asia/Kolkata" fallback="IST" /> },
];

const messageChannels: Array<{ name: SocialName; action: string; handle: string; href: string }> = [
  { name: "linkedin", action: "Message on LinkedIn", handle: "in/shivambhadani", href: site.linkedin },
  { name: "x", action: "DM on X", handle: "@shivambhadani_", href: site.x },
];

const firstMessage: Array<{ title: string; body: string }> = [
  { title: "The role", body: "The title, the level, and which team it’s in." },
  { title: "The work", body: "What the team is building, and where I would fit in." },
  { title: "Location and timing", body: "Office, hybrid or remote, and when you want someone to start." },
];

const draftHref = `mailto:${site.email}?${new URLSearchParams({
  subject: "Role at ",
  body: "Hi Shivam,\n\nThe role:\nThe work:\nLocation and timing:\n\n",
})
  .toString()
  .replace(/\+/g, "%20")}`;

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

export default function ContactPage() {
  return (
    <PageShell current="contact">
      <div className="flex flex-wrap items-start gap-x-12 gap-y-8 border-b border-rule pb-9">
        <div className="min-w-0 flex-[999_1_560px]">
          <h1 className="max-w-[32ch] text-2xl font-semibold">Hiring? I’d like to hear about it.</h1>
          <p className="mt-5 max-w-prose text-md">
            I’m a Software Development Engineer 2 at Zomato, working across backend, frontend, infrastructure and AI.
            If you’re hiring for a role where that range helps, email me, book a call, or message me on LinkedIn or X.
          </p>

          <Block title="Reach me for hiring" meta="Email, call, LinkedIn or X" className="mt-7">
            <div className="flex flex-col gap-3 p-4 sm:p-5">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <MailIcon className="size-4.5 shrink-0 text-ink-soft" />
                <span className="font-semibold">Email</span>
                <span className="rounded-control border border-rule bg-wash px-1.5 font-mono text-xs leading-5 font-medium tracking-wide text-muted uppercase">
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
            <ExternalLink
              href={site.booking}
              className="group/tile flex w-full items-center gap-3 border-t border-rule px-4 py-3.5 text-ink hover:bg-wash hover:text-ink hover:no-underline sm:px-5"
            >
              <CalendarIcon className="size-5 shrink-0 text-ink-soft" />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="font-semibold">Book a 30-minute call</span>
                <span className="text-sm text-muted">Pick a time that works for you on Cal.com</span>
              </span>
              <span
                aria-hidden="true"
                className="text-muted transition-transform group-hover/tile:translate-x-0.5 group-hover/tile:-translate-y-0.5 group-hover/tile:text-ink"
              >
                ↗
              </span>
            </ExternalLink>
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
            <FactList facts={facts} labelClassName="w-24" />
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
        <SectionHeading id="message-title" title="Your first message" />
        <div className="grid border-t border-b border-t-ink border-b-rule lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="flex min-w-0 flex-col pt-6 pb-5 lg:pr-12">
            <p className="text-xl font-semibold">You don’t need to write a long email.</p>
            <p className="mt-3 max-w-[56ch] text-md text-muted">
              A few lines is enough. If you’re hiring, these three things help me give you a clear answer quickly.
            </p>
            <dl className="mt-6 border-t border-rule">
              {firstMessage.map((item) => (
                <div
                  key={item.title}
                  className="grid gap-x-6 gap-y-0.5 border-b border-rule py-3.5 last:border-b-0 last:pb-0 sm:grid-cols-[11rem_minmax(0,1fr)]"
                >
                  <dt className="font-semibold">{item.title}</dt>
                  <dd className="text-muted">{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex min-w-0 flex-col gap-4 border-t border-rule bg-wash p-5 lg:border-t-0">
            <p className="text-xs font-medium text-muted">For example</p>
            <figure className="rounded-card border border-rule bg-paper p-4 text-sm">
              <p className="text-muted">
                Subject: <span className="text-ink">Backend role at Acme</span>
              </p>
              <blockquote className="mt-3 flex flex-col gap-2 border-t border-rule pt-3">
                <p>Hi Shivam,</p>
                <p>
                  I’m hiring a backend engineer (SDE 2) for our payments team. We’re building a new refunds service, and
                  you would own it from the start.
                </p>
                <p>The role is remote, and we’d like someone to start in March. Are you free for a call this week?</p>
              </blockquote>
            </figure>
            <div className="mt-auto">
              <ButtonLink href={draftHref} variant="primary" size="md">
                Start an email
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="elsewhere-title" className="mt-10">
        <SectionHeading id="elsewhere-title" title="Elsewhere" />
        <ul className="grid gap-px overflow-hidden rounded-card border border-rule bg-rule sm:grid-cols-2">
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

      <Notice label="Student?" className="mt-10">
        For placement prep, the <Link href="/student-guide">student guide</Link> may already answer your question. If
        not, DM me on X.
      </Notice>
    </PageShell>
  );
}
