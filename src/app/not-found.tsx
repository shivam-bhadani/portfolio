import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Block } from "@/components/Block";
import { ButtonLink } from "@/components/Button";
import { ExternalLink } from "@/components/ExternalLink";
import { PageShell } from "@/components/PageShell";
import { articles, featuredArticle } from "@/data/articles";
import { cx } from "@/lib/cx";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page doesn’t exist. Head home, or pick a page from the site.",
};

const verdict: Array<{ label: string; value: ReactNode }> = [
  { label: "Problem", value: "Find the page you asked for" },
  {
    label: "Verdict",
    value: (
      <span className="inline-flex items-center gap-1.5 text-fail">
        <span aria-hidden="true">✕</span>
        Wrong answer on test 404
      </span>
    ),
  },
  { label: "Expected", value: "A page" },
  { label: "Found", value: "Nothing at this URL" },
  { label: "Time", value: <span className="font-mono tabular-nums">0 ms</span> },
  { label: "Memory", value: <span className="font-mono tabular-nums">0 KB</span> },
];

const destinations: Array<{ label: string; href: string; detail: string }> = [
  { label: "Home", href: "/", detail: "Overview, experience and writing." },
  { label: "About", href: "/about", detail: "Background and contest results." },
  { label: "Experience", href: "/experience", detail: "Roles and work at each company." },
  { label: "Student guide", href: "/student-guide", detail: "Placement prep for college students." },
  { label: "Contact", href: "/contact", detail: "Email, LinkedIn or X." },
];

export default function NotFound() {
  return (
    <PageShell>
      <section className="flex flex-wrap items-start gap-x-12 gap-y-8 border-b border-rule pb-9">
        <div className="min-w-0 flex-[999_1_560px]">
          <p className="font-mono text-xs font-medium tracking-wide text-muted uppercase">Error · 404</p>
          <p
            aria-hidden="true"
            className="mt-3 flex items-end font-mono text-[96px] leading-none font-semibold tracking-tight tabular-nums select-none sm:text-[128px]"
          >
            404
            <span className="mb-3 ml-2 inline-block h-[0.12em] w-[0.5em] animate-pulse bg-ink sm:mb-4" />
          </p>
          <h1 className="mt-5 text-2xl font-semibold">This page doesn’t exist.</h1>
          <p className="mt-3 max-w-prose text-md text-muted">
            The link may be old, or the URL has a typo. Nothing was lost on your side, so pick up from one of the pages
            below.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <ButtonLink href="/" variant="primary" size="md">
              Go home
            </ButtonLink>
            <ButtonLink href="/contact" size="md">
              Get in touch
            </ButtonLink>
          </div>
        </div>

        <Block title="Submission" meta={<span className="font-mono tabular-nums">#404</span>} className="flex-[1_1_320px]">
          <dl className="text-sm">
            {verdict.map((row) => (
              <div key={row.label} className="flex gap-4 border-b border-rule px-3 py-2.5 last:border-b-0">
                <dt className="w-22 shrink-0 text-muted">{row.label}</dt>
                <dd className="min-w-0 font-medium">{row.value}</dd>
              </div>
            ))}
          </dl>
        </Block>
      </section>

      <section aria-labelledby="pages-title" className="mt-9">
        <div className="mb-3.5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h2 id="pages-title" className="text-lg font-semibold">
            Try one of these
          </h2>
          <p className="text-muted">Every page on the site.</p>
        </div>
        <ul className="grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-5">
          {destinations.map((destination, index) => (
            <li
              key={destination.href}
              className={cx("flex bg-paper", index === destinations.length - 1 && "sm:col-span-2 lg:col-span-1")}
            >
              <Link
                href={destination.href}
                className="group/page flex w-full flex-col gap-1.5 p-4 text-ink hover:bg-wash hover:text-ink hover:no-underline"
              >
                <span className="flex items-center justify-between font-mono text-xs text-muted">
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover/page:translate-x-0.5 group-hover/page:text-ink"
                  >
                    →
                  </span>
                </span>
                <span className="text-md font-semibold">{destination.label}</span>
                <span className="text-sm text-muted">{destination.detail}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="writing-title" className="mt-10">
        <div className="mb-3.5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h2 id="writing-title" className="text-lg font-semibold">
            Or read something instead
          </h2>
          <p className="text-muted">Backend and infrastructure, from first principles.</p>
          <ExternalLink href={site.medium} className="ml-auto text-sm">
            All on Medium <span aria-hidden="true">↗</span>
          </ExternalLink>
        </div>
        <div className="grid border-t border-b border-t-ink border-b-rule lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <article className="flex flex-col gap-2.5 border-b border-rule bg-wash p-5 lg:border-b-0">
            <p className="font-mono text-xs text-muted">Featured · {featuredArticle.topic}</p>
            <h3 className="text-lg font-semibold">
              <ExternalLink href={featuredArticle.url}>{featuredArticle.title}</ExternalLink>
            </h3>
            <p className="text-sm text-muted">{featuredArticle.summary}</p>
            <ul className="mt-1 flex flex-wrap gap-1.5">
              {featuredArticle.covers.slice(0, 6).map((topic) => (
                <li key={topic} className="border border-rule bg-paper px-2 py-0.5 text-xs text-ink-soft">
                  {topic}
                </li>
              ))}
            </ul>
            <div className="mt-3 lg:mt-auto lg:pt-3">
              <ButtonLink href={featuredArticle.url} variant="primary">
                Read the article <span aria-hidden="true">↗</span>
              </ButtonLink>
            </div>
          </article>
          <ul className="flex flex-col lg:pl-6">
            {articles.map((article) => (
              <li
                key={article.url}
                className="flex flex-col justify-center border-b border-rule py-3 last:border-b-0 lg:flex-1 lg:py-4"
              >
                <p className="font-mono text-xs text-muted">{article.topic}</p>
                <ExternalLink href={article.url} className="mt-0.5 inline-block font-medium">
                  {article.title} <span aria-hidden="true">↗</span>
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
