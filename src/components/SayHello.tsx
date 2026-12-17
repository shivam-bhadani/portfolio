import Link from "next/link";
import { experiences } from "@/data/experiences";
import { site } from "@/lib/site";
import { ButtonLink } from "./Button";
import { CopyButton } from "./CopyButton";
import { ExternalLink } from "./ExternalLink";
import { LocalTime } from "./LocalTime";
import { MailIcon } from "./MailIcon";
import { SectionHeading } from "./SectionHeading";
import { SocialIcon, type SocialName } from "./SocialIcons";

const messageChannels: Array<{ name: SocialName; action: string; handle: string; href: string }> = [
  { name: "linkedin", action: "Message on LinkedIn", handle: "in/shivambhadani", href: site.linkedin },
  { name: "x", action: "DM on X", handle: "@shivambhadani_", href: site.x },
];

export function SayHello({ className }: { className?: string }) {
  return (
    <section aria-labelledby="contact-title" className={className}>
      <SectionHeading
        id="contact-title"
        title="Say hello"
        meta="Email is the quickest way to reach me."
        action={
          <Link href="/contact">
            Other ways to reach me <span aria-hidden="true">→</span>
          </Link>
        }
      />
      <div className="grid border-t border-b border-t-ink border-b-rule lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div className="flex min-w-0 flex-col pt-6 pb-5 lg:pr-12">
          <p className="max-w-[28ch] text-xl font-semibold text-balance">
            Hiring, or building something hard? Let’s talk.
          </p>
          <p className="mt-4 max-w-[56ch] text-md text-muted">
            I’m looking for my next role. If your team is hiring, I’d love to hear about it. I’m also happy to help if
            you’re working on a system that needs to scale, or if you want a second opinion on an idea. You don’t need
            to write much. A few lines is enough.
          </p>
          <dl className="mt-8 grid grid-cols-3 gap-x-4 border-t border-rule pt-4 sm:gap-x-6 lg:mt-auto">
            <div>
              <dt className="text-xs text-muted">Currently</dt>
              <dd className="mt-0.5 text-sm font-medium">SDE 2 at {experiences[0].company}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Local time</dt>
              <dd className="mt-0.5 text-sm font-medium">
                <LocalTime timeZone="Asia/Kolkata" fallback="IST" />
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Open to</dt>
              <dd className="mt-0.5 text-sm font-medium">New roles</dd>
            </div>
          </dl>
        </div>

        <div className="flex min-w-0 flex-col gap-5 border-t border-rule bg-wash p-5 lg:border-t-0">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <MailIcon className="size-4.5 shrink-0 text-ink-soft" />
              <span className="font-semibold">Email</span>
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

          <div>
            <p className="mb-2 text-xs font-medium text-muted">Or message me</p>
            <ul className="grid gap-px overflow-hidden rounded-card border border-rule bg-rule">
              {messageChannels.map((channel) => (
                <li key={channel.name} className="flex bg-paper">
                  <ExternalLink
                    href={channel.href}
                    className="group/tile flex w-full items-center gap-3 px-4 py-3 text-ink hover:bg-selected hover:text-ink hover:no-underline"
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
          </div>
        </div>
      </div>
    </section>
  );
}
