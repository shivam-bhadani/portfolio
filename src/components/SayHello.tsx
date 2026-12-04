import Link from "next/link";
import { site } from "@/lib/site";
import { ButtonLink } from "./Button";
import { CopyButton } from "./CopyButton";
import { ExternalLink } from "./ExternalLink";
import { MailIcon } from "./MailIcon";
import { SocialIcon, type SocialName } from "./SocialIcons";

const messageChannels: Array<{ name: SocialName; action: string; handle: string; href: string }> = [
  { name: "linkedin", action: "Message on LinkedIn", handle: "in/shivambhadani", href: site.linkedin },
  { name: "x", action: "DM on X", handle: "@shivambhadani_", href: site.x },
];

const talkAbout: Array<{ title: string; body: string }> = [
  { title: "Roles", body: "Engineering roles, and the team and problem behind them." },
  { title: "Systems", body: "Scaling, reliability and cost, from backend to infrastructure." },
  { title: "AI", body: "Building AI features that hold up in production." },
];

export function SayHello({ className }: { className?: string }) {
  return (
    <section aria-labelledby="contact-title" className={className}>
      <div className="mb-3.5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <h2 id="contact-title" className="text-lg font-semibold">
          Say hello
        </h2>
        <p className="text-muted">Email is the fastest way to reach me.</p>
        <Link href="/contact" className="ml-auto text-sm">
          Every way to reach me <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="grid border-t border-b border-t-ink border-b-rule lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div className="flex min-w-0 flex-col py-5 lg:pr-8">
          <p className="max-w-prose text-lg">Let’s talk about the problem you’re solving.</p>
          <p className="mt-2 max-w-prose text-md text-muted">
            I’m always happy to talk engineering: a role you’re hiring for, a system that has to scale, or an idea you
            want a second opinion on. A few lines of context help me reply well.
          </p>
          <ol className="mt-6 grid border-t border-rule sm:grid-cols-3">
            {talkAbout.map((item, index) => (
              <li
                key={item.title}
                className="flex flex-col gap-1 border-b border-rule py-4 last:border-b-0 last:pb-0 sm:border-b-0 sm:pr-5 sm:pb-0 sm:not-first:border-l sm:not-first:pl-5"
              >
                <span aria-hidden="true" className="font-mono text-xs text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-sm text-muted">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex min-w-0 flex-col gap-5 border-t border-rule bg-wash p-5 lg:border-t-0">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <MailIcon className="size-4.5 shrink-0 text-ink-soft" />
              <span className="font-semibold">Email</span>
              <span className="border border-rule bg-paper px-1.5 font-mono text-xs leading-5 font-medium tracking-wide text-muted uppercase">
                Fastest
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

          <div>
            <p className="mb-2 text-xs font-medium text-muted">Or message me</p>
            <ul className="grid gap-px border border-rule bg-rule">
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
