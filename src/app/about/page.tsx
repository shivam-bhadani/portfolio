import type { Metadata } from "next";
import Link from "next/link";
import { Block } from "@/components/Block";
import { ButtonLink } from "@/components/Button";
import { ExternalLink } from "@/components/ExternalLink";
import { FactList, type Fact } from "@/components/FactList";
import { PageShell } from "@/components/PageShell";
import { SayHello } from "@/components/SayHello";
import { SectionHeading } from "@/components/SectionHeading";
import { SocialIcon, type SocialName } from "@/components/SocialIcons";
import { Table, Td, Th } from "@/components/Table";
import { areas } from "@/data/areas";
import { bestCodeforcesResult, codeforces, contestResults, ratings } from "@/data/competitive";
import { experiences } from "@/data/experiences";
import { formatMonth } from "@/lib/dates";
import { cx } from "@/lib/cx";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Shivam Bhadani is a Software Development Engineer 2 at Zomato and an IIT Kanpur graduate, working across backend, frontend, infrastructure and AI. Codeforces Expert.",
  alternates: { canonical: "/about" },
};

const facts: Fact[] = [
  { label: "Role", value: "Software Development Engineer 2 at Zomato" },
  { label: "Education", value: "IIT Kanpur" },
  { label: "From", value: "Jharkhand, India" },
  { label: "Codeforces", value: codeforces.title },
  { label: "Hobbies", value: "Anime, football" },
  {
    label: "Elsewhere",
    value: (
      <span className="flex flex-wrap gap-x-3">
        <ExternalLink href={site.github}>GitHub</ExternalLink>
        <ExternalLink href={site.linkedin}>LinkedIn</ExternalLink>
        <ExternalLink href={site.x}>X</ExternalLink>
      </span>
    ),
  },
];

const stats: Array<{ value: string; icon?: SocialName; label: string; detail: string; url?: string }> = [
  ...ratings.map((rating) => ({
    value: rating.maxRating.toString(),
    icon: rating.icon,
    label: `${rating.platform} max rating`,
    detail: rating.title,
    url: rating.url,
  })),
  {
    value: `#${bestCodeforcesResult.globalRank}`,
    icon: codeforces.icon,
    label: "Codeforces best global rank",
    detail: bestCodeforcesResult.contest.replace(/^Codeforces /, ""),
    url: codeforces.url,
  },
];

const path = experiences
  .flatMap((experience) => experience.roles.map((role) => ({ ...role, company: experience.company })))
  .reverse();

export default function AboutPage() {
  return (
    <PageShell current="about">
      <div className="flex flex-wrap items-start gap-x-12 gap-y-8 border-b border-rule pb-9">
        <div className="min-w-0 flex-[999_1_560px]">
          <p className="font-mono text-xs font-medium tracking-wide text-muted uppercase">About</p>
          <h1 className="mt-2 max-w-[28ch] text-2xl font-semibold">
            A generalist engineer who works wherever the problem is.
          </h1>
          <div className="mt-5 flex max-w-prose flex-col gap-3 text-md">
            <p>
              I’m {site.name}, a software engineer from Jharkhand, India. I graduated from IIT Kanpur in 2024. There I spent my
              spare hours on competitive programming and on building across backend, frontend, infrastructure and
              Web3. Trying a bit of everything gave me a working feel for most of tech.
            </p>
            <p>
              Today I’m a Software Development Engineer 2 at Zomato, where I still work across the stack, now with
              AI in the mix. I care most about two things: keeping large systems fast and reliable under real traffic, and
              how AI is changing what software can do, from models that reason to agents that act.
            </p>
            <p>
              In my free time I write <ExternalLink href={site.medium}>tech blogs</ExternalLink>, read AI research
              papers, and maintain the student guide on this site so juniors don’t have to learn placement prep the
              hard way. If it helped you, you can <Link href="/support">buy me a coffee</Link>.
            </p>
            <p>
              Away from the keyboard, I watch a lot of <ExternalLink href={site.anilist}>anime</ExternalLink> and
              follow football closely, cheering for Real Madrid and Manchester United.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <ButtonLink href="/contact" variant="primary" size="md">
              Get in touch
            </ButtonLink>
            <ButtonLink href="/experience" size="md">
              See my experience
            </ButtonLink>
          </div>
        </div>

        <Block title="At a glance" className="flex-[1_1_300px]">
          <FactList facts={facts} labelClassName="w-22" />
        </Block>
      </div>

      <section aria-labelledby="cp-title" className="mt-9">
        <SectionHeading id="cp-title" title="Competitive programming" meta="Best results" />
        <dl className="grid grid-cols-2 border-t border-ink lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={cx(
                "flex flex-col-reverse justify-end gap-1 border-b border-rule py-4 pr-4",
                index % 2 === 1 && "border-l pl-4",
                index > 0 && "lg:border-l lg:pl-4",
                "lg:border-b-0",
              )}
            >
              <dt className="flex items-start gap-1.5 text-xs text-muted">
                {stat.icon ? <SocialIcon name={stat.icon} className="size-4 shrink-0 text-ink-soft" /> : null}
                <span>
                  {stat.url ? (
                    <ExternalLink href={stat.url}>
                      {stat.label} <span aria-hidden="true">↗</span>
                    </ExternalLink>
                  ) : (
                    stat.label
                  )}{" "}
                  · <span className="text-ink-soft">{stat.detail}</span>
                </span>
              </dt>
              <dd className="font-mono text-2xl font-semibold tabular-nums">{stat.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6">
          <Block title="Contest results">
            <Table>
              <thead>
                <tr>
                  <Th>Contest</Th>
                  <Th align="right">Global rank</Th>
                </tr>
              </thead>
              <tbody>
                {contestResults.map((result) => (
                  <tr key={result.contest}>
                    <Td>
                      {result.contest}
                      {result.note ? <span className="text-muted"> ({result.note})</span> : null}
                    </Td>
                    <Td align="right">{result.globalRank}</Td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Block>
        </div>
      </section>

      <section aria-labelledby="areas-title" className="mt-10">
        <SectionHeading id="areas-title" title="What I work on" meta="Not tied to one stack." />
        <ul className="grid gap-px overflow-hidden rounded-card border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-5">
          {areas.map((area, index) => (
            <li
              key={area.area}
              className={cx("flex flex-col gap-1.5 bg-paper p-4", index === areas.length - 1 && "sm:col-span-2 lg:col-span-1")}
            >
              <span aria-hidden="true" className="font-mono text-xs text-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-md font-semibold">{area.area}</h3>
              <ul className="mt-1 flex flex-col gap-1.5 text-sm text-muted">
                {area.focus.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="mt-2 size-1 shrink-0 bg-control" />
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="path-title" className="mt-10">
        <SectionHeading
          id="path-title"
          title="Path so far"
          action={
            <Link href="/experience">
              Full experience <span aria-hidden="true">→</span>
            </Link>
          }
        />
        <ol className="grid gap-y-5 lg:grid-cols-5 lg:gap-x-4">
          {path.map((step, index) => {
            const current = index === path.length - 1 && !step.end;
            return (
              <li key={`${step.company}-${step.title}`} className="group/step relative pl-6 lg:pt-6 lg:pl-0">
                <span
                  aria-hidden="true"
                  className="absolute top-1.75 -bottom-5 left-0.75 w-px bg-control group-last/step:hidden lg:top-0.75 lg:-right-4 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto"
                />
                <span
                  aria-hidden="true"
                  className={cx(
                    "absolute top-1.75 left-0 size-1.75 lg:top-0",
                    current ? "bg-ink" : "border border-ink bg-paper",
                  )}
                />
                <p className="text-xs text-muted tabular-nums">
                  <time dateTime={step.start}>{formatMonth(step.start)}</time>
                  {current ? " · now" : null}
                </p>
                <p className={cx("mt-1", current ? "font-semibold" : "font-medium")}>{step.title}</p>
                <p className="text-sm text-muted">{step.company}</p>
              </li>
            );
          })}
        </ol>
      </section>

      <SayHello className="mt-10" />
    </PageShell>
  );
}
