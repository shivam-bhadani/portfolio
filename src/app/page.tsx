import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Block } from "@/components/Block";
import { ButtonLink } from "@/components/Button";
import { ExternalLink } from "@/components/ExternalLink";
import { PageShell } from "@/components/PageShell";
import { SayHello } from "@/components/SayHello";
import { Period } from "@/components/Period";
import { SocialIcon, type SocialName } from "@/components/SocialIcons";
import { areas } from "@/data/areas";
import { articles, featuredArticle } from "@/data/articles";
import { contestResults, ratings } from "@/data/competitive";
import { companyPeriod, experiences } from "@/data/experiences";
import { cx } from "@/lib/cx";
import { newTabLabel, newTabProps } from "@/lib/links";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: site.name },
  alternates: { canonical: "/" },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: "Software Engineer",
  worksFor: { "@type": "Organization", name: experiences[0].company, url: "https://www.zomato.com" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Indian Institute of Technology Kanpur" },
  sameAs: [
    site.linkedin,
    site.github,
    site.x,
    site.instagram,
    site.medium,
    ...ratings.flatMap((rating) => (rating.url ? [rating.url] : [])),
  ],
};

const facts: Array<{ label: string; value: ReactNode }> = [
  { label: "Current designation", value: `SDE 2 at ${experiences[0].company}` },
  { label: "Education", value: "IIT Kanpur" },
  { label: "Based in", value: "Gurugram, India" },
  { label: "Codeforces", value: `Expert · ${ratings.find((rating) => rating.platform === "Codeforces")?.maxRating}` },
];

const socials: Array<{ name: SocialName; label: string; href: string }> = [
  { name: "github", label: "GitHub", href: site.github },
  { name: "linkedin", label: "LinkedIn", href: site.linkedin },
  { name: "x", label: "X", href: site.x },
];

const platformIcons: Record<string, SocialName> = {
  Codeforces: "codeforces",
  CodeChef: "codechef",
  LeetCode: "leetcode",
};

const bestCodeforces = contestResults
  .filter((result) => result.contest.startsWith("Codeforces"))
  .reduce((best, result) => (result.globalRank < best.globalRank ? result : best));

const codeforcesUrl = ratings.find((rating) => rating.platform === "Codeforces")?.url;

const stats: Array<{ value: string; icon: SocialName; label: string; url?: string }> = [
  ...ratings.map((rating) => ({
    value: rating.maxRating.toString(),
    icon: platformIcons[rating.platform],
    label: `${rating.platform} · ${rating.title}`,
    url: rating.url,
  })),
  { value: `#${bestCodeforces.globalRank}`, icon: "codeforces", label: "Best Codeforces global rank", url: codeforcesUrl },
];

function SectionHeading({
  id,
  title,
  meta,
  action,
}: {
  id: string;
  title: string;
  meta?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-3.5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
      <h2 id={id} className="text-lg font-semibold">
        {title}
      </h2>
      {meta ? <p className="text-muted">{meta}</p> : null}
      {action ? <div className="ml-auto text-sm">{action}</div> : null}
    </div>
  );
}

export default function Home() {
  return (
    <PageShell current="home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <section className="flex flex-wrap items-start gap-x-12 gap-y-8 border-b border-rule pb-9">
        <div className="min-w-0 flex-[999_1_560px]">
          <p className="font-mono text-xs font-medium tracking-wide text-muted uppercase">
            Software engineer · Zomato
          </p>
          <h1 className="mt-2 text-2xl font-semibold">{site.name}</h1>
          <p className="mt-4 max-w-[46ch] text-lg">
            A software engineer at Zomato, working across backend, frontend, infrastructure and AI.
          </p>
          <p className="mt-3 max-w-prose text-md text-muted">
            IIT Kanpur graduate and Codeforces Expert. I like making large systems fast, reliable and cheaper to run. In
            my free time I write about backend and infrastructure.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <ButtonLink href="/contact" variant="primary" size="md">
              Get in touch
            </ButtonLink>
            <ButtonLink href="/experience" size="md">
              View experience
            </ButtonLink>
            <ul className="flex items-center gap-1 sm:ml-2">
              {socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    {...newTabProps}
                    aria-label={`${social.label} (${newTabLabel})`}
                    title={social.label}
                    className="inline-flex size-9 items-center justify-center text-muted hover:text-ink"
                  >
                    <SocialIcon name={social.name} className="size-4.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Block title="At a glance" className="flex-[1_1_320px]">
          <dl className="text-sm">
            {facts.map((fact) => (
              <div key={fact.label} className="flex gap-4 border-b border-rule px-3 py-2.5 last:border-b-0">
                <dt className="w-36 shrink-0 text-muted">{fact.label}</dt>
                <dd className="min-w-0 font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Block>
      </section>

      <section aria-labelledby="areas-title" className="mt-9">
        <SectionHeading
          id="areas-title"
          title="What I work on"
          meta="Not tied to one stack."
          action={
            <Link href="/about">
              More about me <span aria-hidden="true">→</span>
            </Link>
          }
        />
        <ul className="grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-5">
          {areas.map((area, index) => (
            <li
              key={area.area}
              className={cx(
                "flex flex-col gap-1.5 bg-paper p-4",
                index === areas.length - 1 && "sm:col-span-2 lg:col-span-1",
              )}
            >
              <span aria-hidden="true" className="font-mono text-xs text-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-md font-semibold">{area.area}</h3>
              <ul className="flex flex-col gap-1 text-sm text-muted">
                {area.focus.slice(0, 3).map((item) => (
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

      <div className="mt-10 flex flex-wrap items-start gap-x-10 gap-y-10">
        <section aria-labelledby="experience-title" className="min-w-0 flex-[999_1_560px]">
          <SectionHeading
            id="experience-title"
            title="Experience"
            action={
              <Link href="/experience">
                Full experience <span aria-hidden="true">→</span>
              </Link>
            }
          />
          <ol className="border-t border-ink">
            {experiences.map((experience) => {
              const period = companyPeriod(experience);
              const roles = experience.roles.map((role) => role.title).reverse();
              return (
                <li
                  key={experience.id}
                  className="grid gap-x-6 gap-y-1 border-b border-rule py-4 sm:grid-cols-[9.5rem_minmax(0,1fr)]"
                >
                  <p className="font-mono text-xs text-muted tabular-nums sm:pt-1">
                    <Period start={period.start} end={period.end} />
                  </p>
                  <div className="min-w-0">
                    <h3 className="text-md font-semibold">{experience.company}</h3>
                    <p className="text-sm">
                      {roles.map((title, index) => (
                        <span key={title}>
                          {index > 0 ? <span className="text-muted"> → </span> : null}
                          {title}
                        </span>
                      ))}
                    </p>
                    <p className="mt-1 text-sm text-muted">{experience.summary}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <section aria-labelledby="cp-title" className="min-w-0 flex-[1_1_300px]">
          <SectionHeading id="cp-title" title="Competitive programming" />
          <ul className="grid grid-cols-2 gap-px border border-rule bg-rule">
            {stats.map((stat) => {
              const content = (
                <>
                  <span className="flex items-center gap-2">
                    <SocialIcon name={stat.icon} className="size-4 shrink-0 text-ink-soft" />
                    <span className="text-xl font-semibold tabular-nums">{stat.value}</span>
                    {stat.url ? (
                      <span
                        aria-hidden="true"
                        className="ml-auto self-start text-muted transition-transform group-hover/stat:translate-x-0.5 group-hover/stat:-translate-y-0.5 group-hover/stat:text-ink"
                      >
                        ↗
                      </span>
                    ) : null}
                  </span>
                  <span className="text-xs text-muted">{stat.label}</span>
                </>
              );
              return (
                <li key={stat.label} className="flex bg-paper">
                  {stat.url ? (
                    <ExternalLink
                      href={stat.url}
                      className="group/stat flex w-full flex-col gap-1 p-3.5 text-ink hover:bg-wash hover:text-ink hover:no-underline"
                    >
                      {content}
                    </ExternalLink>
                  ) : (
                    <div className="flex w-full flex-col gap-1 p-3.5">{content}</div>
                  )}
                </li>
              );
            })}
          </ul>
          <p className="mt-3 flex flex-wrap gap-x-3 text-sm text-muted">
            Max ratings on each platform.
            <Link href="/about" className="ml-auto">
              Contest results <span aria-hidden="true">→</span>
            </Link>
          </p>
        </section>
      </div>

      <section aria-labelledby="writing-title" className="mt-10">
        <SectionHeading
          id="writing-title"
          title="Writing"
          meta="In my free time: backend and infrastructure, from first principles."
          action={
            <ExternalLink href={site.medium}>
              All on Medium <span aria-hidden="true">↗</span>
            </ExternalLink>
          }
        />
        <div className="grid border-t border-b border-t-ink border-b-rule lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <article className="flex flex-col gap-2.5 border-b border-rule bg-wash p-5 lg:border-b-0">
            <p className="font-mono text-xs text-muted">Start here · {featuredArticle.topic}</p>
            <h3 className="text-lg font-semibold">
              <ExternalLink href={featuredArticle.url}>{featuredArticle.title}</ExternalLink>
            </h3>
            <p className="text-sm text-muted">{featuredArticle.summary}</p>
            <div className="mt-2">
              <p className="text-xs font-medium text-muted">Covers {featuredArticle.sections} sections, including</p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {featuredArticle.covers.map((topic) => (
                  <li key={topic} className="border border-rule bg-paper px-2 py-0.5 text-xs text-ink-soft">
                    {topic}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-3 lg:mt-auto lg:pt-3">
              <ButtonLink href={featuredArticle.url} variant="primary">
                Read the article <span aria-hidden="true">↗</span>
              </ButtonLink>
            </div>
          </article>
          <ul className="flex flex-col lg:pl-6">
            {articles.map((article) => (
              <li key={article.url} className="flex flex-col justify-center border-b border-rule py-3 last:border-b-0 lg:flex-1 lg:py-5">
                <p className="font-mono text-xs text-muted">{article.topic}</p>
                <ExternalLink href={article.url} className="mt-0.5 inline-block font-medium">
                  {article.title} <span aria-hidden="true">↗</span>
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SayHello className="mt-10" />
    </PageShell>
  );
}
