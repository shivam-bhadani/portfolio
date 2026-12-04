import type { Metadata } from "next";
import Link from "next/link";
import { Block } from "@/components/Block";
import { ButtonLink } from "@/components/Button";
import { ExternalLink } from "@/components/ExternalLink";
import { GuideList, TopicPanel, type TopicInfo } from "@/components/GuideIndex";
import { Notice } from "@/components/Notice";
import { PageShell } from "@/components/PageShell";
import { getAllPosts, topics, type Topic } from "@/lib/posts";
import { cx } from "@/lib/cx";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Student guide",
  description:
    "Short, practical posts on placements, DSA, competitive programming and the off-campus job hunt, for college students in India.",
  alternates: { canonical: "/student-guide" },
};

const summaries: Record<Topic, string> = {
  Interviews: "What gets asked in software interviews, and how to handle DSA rounds.",
  "Job search": "Finding openings, resumes, referrals and getting shortlisted.",
  DSA: "Online assessments, LeetCode, and preparing when time is short.",
  "Competitive programming": "A Codeforces roadmap, and answers to common questions.",
};

const startHere = [
  "minimum-knowledge-to-crack-interviews",
  "how-to-search-and-apply-for-off-campus-jobs-and-internships",
  "what-to-do-to-get-shortlisted-for-interviews",
];

export default function StudentGuidePage() {
  const posts = getAllPosts();
  const path = startHere.flatMap((slug) => posts.filter((post) => post.slug === slug));
  const items: TopicInfo[] = topics.map((topic) => ({
    topic,
    summary: summaries[topic],
    count: posts.filter((post) => post.topic === topic).length,
  }));

  return (
    <PageShell current="guide">
      <div className="flex flex-wrap items-start gap-x-12 gap-y-8 border-b border-rule pb-9">
        <div className="min-w-0 flex-[999_1_560px]">
          <p className="font-mono text-xs font-medium tracking-wide text-muted uppercase">Student guide</p>
          <h1 className="mt-2 max-w-[32ch] text-2xl font-semibold">Placement prep, without learning it the hard way.</h1>
          <p className="mt-5 max-w-prose text-md">
            Short, practical posts on placements, DSA, competitive programming and the off-campus job hunt, for college
            students in India.
          </p>
          <p className="mt-3 text-sm text-muted">
            By <Link href="/about">{site.name}</Link> · Codeforces Expert · IIT Kanpur
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <ButtonLink href={`/student-guide/${posts[0].slug}`} variant="primary" size="md">
              Start reading
            </ButtonLink>
            <ButtonLink href="#all-posts" size="md">
              Browse all {posts.length} posts
            </ButtonLink>
          </div>
        </div>
        <Block title="Topics" meta={`${posts.length} posts`} className="flex-[1_1_320px]">
          <TopicPanel items={items} />
        </Block>
      </div>

      <section aria-labelledby="path-title" className="mt-9">
        <div className="mb-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h2 id="path-title" className="text-lg font-semibold">
            Start here
          </h2>
          <p className="text-muted">New to placement prep? Read these three in order.</p>
        </div>
        <ol className="grid gap-y-6 lg:grid-cols-3 lg:gap-x-8">
          {path.map((post, index) => (
            <li key={post.slug} className="group/step relative pl-9 lg:pt-9 lg:pl-0">
              <span
                aria-hidden="true"
                className="absolute top-6 -bottom-6 left-2.75 w-px bg-control group-last/step:hidden lg:top-2.75 lg:-right-8 lg:bottom-auto lg:left-6 lg:h-px lg:w-auto"
              />
              <span
                aria-hidden="true"
                className={cx(
                  "absolute top-0 left-0 flex size-6 items-center justify-center font-mono text-xs font-semibold",
                  index === 0 ? "bg-ink text-paper" : "border border-ink bg-paper text-ink",
                )}
              >
                {index + 1}
              </span>
              <p className="font-mono text-xs text-muted tabular-nums">
                {post.topic} · {post.readMinutes} min
              </p>
              <Link href={`/student-guide/${post.slug}`} className="mt-1 block text-md font-semibold">
                {post.title}
              </Link>
              <p className="mt-1.5 text-sm text-muted">{post.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="all-title" className="mt-12">
        <div className="mb-3.5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h2 id="all-title" className="text-lg font-semibold">
            All posts
          </h2>
          <p className="text-muted">Grouped by topic. Read time at 200 words per minute.</p>
        </div>
        <GuideList posts={posts} items={items} />
      </section>

      <Notice label="Question the guide doesn’t cover?" className="mt-10">
        DM me on <ExternalLink href={site.x}>X</ExternalLink>, or find every way to reach me on the{" "}
        <Link href="/contact">contact page</Link>.
      </Notice>
    </PageShell>
  );
}
