import type { Metadata } from "next";
import Link from "next/link";
import { Block } from "@/components/Block";
import { ExternalLink } from "@/components/ExternalLink";
import { ButtonLink } from "@/components/Button";
import { PageShell } from "@/components/PageShell";
import { Period } from "@/components/Period";
import { Table, Td, Th } from "@/components/Table";
import { articles, featuredArticle } from "@/data/articles";
import { ratings } from "@/data/competitive";
import { companyPeriod, experiences } from "@/data/experiences";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: site.name },
  alternates: { canonical: "/" },
};

const covers = featuredArticle.covers ?? [];

export default function Home() {
  return (
    <PageShell current="home">
      <section className="mb-7 border-b border-rule pb-7">
        <h1 className="text-xl font-semibold">{site.name}</h1>
        <p className="mt-1.5 max-w-prose text-md text-muted">
          Software Development Engineer 2 at Zomato. IIT Kanpur graduate. A generalist engineer: backend, frontend,
          infrastructure, AI, whatever the problem needs.
        </p>
        <div className="mt-4.5 flex flex-wrap gap-2">
          <ButtonLink href="/contact" variant="primary" size="md">
            Get in touch
          </ButtonLink>
          <ButtonLink href="#writing" size="md">
            Read my writing
          </ButtonLink>
        </div>
      </section>

      <section id="writing" aria-labelledby="writing-title" className="mb-9">
        <div className="mb-3.5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h2 id="writing-title" className="text-lg font-semibold">
            Writing
          </h2>
          <p className="text-muted">Backend and infrastructure, explained from first principles. No prior knowledge assumed.</p>
          <ExternalLink href={site.medium} className="ml-auto text-sm">
            All articles on Medium <span aria-hidden="true">↗</span>
          </ExternalLink>
        </div>

        <article className="flex flex-wrap gap-x-10 gap-y-5 border-t border-b border-t-ink border-b-rule pt-5.5 pb-6">
          <div className="min-w-0 flex-[999_1_520px]">
            <p className="text-xs text-muted">Start here · {featuredArticle.topic}</p>
            <h3 className="mt-2 text-xl font-semibold">
              <ExternalLink href={featuredArticle.url}>{featuredArticle.title}</ExternalLink>
            </h3>
            <p className="mt-2.5 max-w-[64ch] text-md text-muted">{featuredArticle.summary}</p>
            <div className="mt-4.5 flex flex-wrap gap-2">
              <ButtonLink href={featuredArticle.url} variant="primary" size="md">
                Read the article <span aria-hidden="true">↗</span>
              </ButtonLink>
              <ButtonLink href={site.medium} size="md">
                Follow on Medium <span aria-hidden="true">↗</span>
              </ButtonLink>
            </div>
          </div>
          {covers.length > 0 ? (
            <div className="min-w-0 flex-[1_1_260px]">
              <h4 className="border-b border-rule pb-1.5 text-xs font-medium text-muted">What it covers</h4>
              <ol className="text-sm">
                {covers.map((topic, index) => (
                  <li key={topic} className="flex gap-3 border-b border-rule py-1.5 last:border-b-0">
                    <span className="text-muted tabular-nums">{index + 1}.</span>
                    {topic}
                  </li>
                ))}
              </ol>
            </div>
          ) : null}
        </article>

        <ul>
          {articles.map((article) => (
            <li
              key={article.url}
              className="flex flex-wrap gap-x-6 gap-y-1 border-b border-rule py-3.5 last:border-b-0"
            >
              <span className="flex-[0_0_140px] pt-0.5 text-sm text-muted">{article.topic}</span>
              <div className="min-w-0 flex-[1_1_420px]">
                <ExternalLink href={article.url} className="text-md font-medium">
                  {article.title} <span aria-hidden="true">↗</span>
                </ExternalLink>
                <p className="mt-0.5 text-sm text-muted">{article.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <div className="flex flex-wrap items-start gap-6">
        <Block title="Experience" meta={`${experiences.length} companies`} className="flex-[999_1_560px]">
          <Table>
            <thead>
              <tr>
                <Th>Company</Th>
                <Th>Role</Th>
                <Th align="right">Period</Th>
              </tr>
            </thead>
            <tbody>
              {experiences.map((experience) => {
                const period = companyPeriod(experience);
                return (
                  <tr key={experience.id}>
                    <Td className="font-medium">{experience.company}</Td>
                    <Td>{experience.roles[0].title}</Td>
                    <Td align="right" className="text-xs whitespace-nowrap">
                      <Period start={period.start} end={period.end} />
                    </Td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
          <div className="border-t border-rule px-3 py-2 text-sm">
            <Link href="/experience">
              Full experience <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Block>

        <Block title="Competitive programming" meta="max rating" className="flex-[1_1_320px]">
          <Table>
            <thead>
              <tr>
                <Th>Platform</Th>
                <Th>Title</Th>
                <Th align="right">Rating</Th>
              </tr>
            </thead>
            <tbody>
              {ratings.map((rating) => (
                <tr key={rating.platform}>
                  <Td>{rating.url ? <ExternalLink href={rating.url}>{rating.platform}</ExternalLink> : rating.platform}</Td>
                  <Td>{rating.title}</Td>
                  <Td align="right">{rating.maxRating}</Td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Block>
      </div>
    </PageShell>
  );
}
