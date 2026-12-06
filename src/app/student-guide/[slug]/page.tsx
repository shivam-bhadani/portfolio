import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/Button";
import { CopyButton } from "@/components/CopyButton";
import { PageShell } from "@/components/PageShell";
import { PostToc, TocList } from "@/components/PostToc";
import { Prose } from "@/components/Prose";
import { SocialIcon } from "@/components/SocialIcons";
import { getAllPosts, getPost, getRelated, topicSlug, type PostMeta } from "@/lib/posts";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<"/student-guide/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/student-guide/${post.slug}` },
    openGraph: {
      type: "article",
      siteName: "Shivam Bhadani",
      title: post.title,
      description: post.description,
      url: `/student-guide/${post.slug}`,
    },
  };
}

function Neighbour({ label, post, align }: { label: string; post?: PostMeta; align: "left" | "right" }) {
  return (
    <div className={align === "left" ? "border-r border-rule py-3 pr-4" : "py-3 pl-4 text-right"}>
      <p className="text-xs text-muted">
        {align === "left" ? <span aria-hidden="true">← </span> : null}
        {label}
        {align === "right" ? <span aria-hidden="true"> →</span> : null}
      </p>
      <Link href={post ? `/student-guide/${post.slug}` : "/student-guide"} className="font-medium">
        {post ? post.title : "All posts"}
      </Link>
    </div>
  );
}

export default async function PostPage({ params }: PageProps<"/student-guide/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const all = getAllPosts();
  const related = getRelated(post);
  const relatedTitle = related.every((other) => other.topic === post.topic) ? `More in ${post.topic}` : "Related posts";
  const url = `${site.url}/student-guide/${post.slug}`;
  const shareX = `https://x.com/intent/post?url=${encodeURIComponent(url)}&text=${encodeURIComponent(post.title)}`;
  const shareLinkedIn = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
  const topicHref = `/student-guide?topic=${topicSlug(post.topic)}`;
  const hasToc = post.toc.length > 0;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    url,
    mainEntityOfPage: url,
    inLanguage: "en",
    articleSection: post.topic,
    author: { "@type": "Person", name: site.name, url: site.url },
    publisher: { "@type": "Person", name: site.name, url: site.url },
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: new URL("/", site.url).toString() },
      { "@type": "ListItem", position: 2, name: "Student guide", item: new URL("/student-guide", site.url).toString() },
      { "@type": "ListItem", position: 3, name: post.title, item: url },
    ],
  };

  return (
    <PageShell current="guide">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }}
      />
      <nav aria-label="Breadcrumb" translate="no" className="font-mono text-xs text-muted wrap-anywhere">
        <Link href="/student-guide">student-guide</Link> / {post.slug}
      </nav>

      <header className="mt-4 border-b border-ink pb-5">
        <h1 className="max-w-[30ch] text-xl font-semibold sm:text-2xl">{post.title}</h1>
        <p className="mt-2 max-w-prose text-md text-muted">{post.description}</p>
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
          <span className="tabular-nums">
            Post {post.order} of {all.length}
          </span>
          <span>{post.readMinutes} min read</span>
          <Link href={topicHref}>{post.topic}</Link>
        </p>
      </header>

      <div className="mt-6 grid items-start gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,1fr)_280px]">
        {hasToc ? (
          <details className="group/toc overflow-hidden rounded-card border border-rule lg:hidden">
            <summary className="flex h-10 cursor-pointer list-none items-center justify-between bg-wash px-3 text-sm font-semibold [&::-webkit-details-marker]:hidden">
              On this page
              <span aria-hidden="true" className="text-muted transition-transform group-open/toc:rotate-180">
                ▾
              </span>
            </summary>
            <div className="border-t border-rule px-3 py-2">
              <TocList toc={post.toc} />
            </div>
          </details>
        ) : null}

        <article className="min-w-0">
          <Prose html={post.html} />

          <div className="max-w-(--container-prose) text-md">
            <div className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-3 border-t border-rule pt-4 text-sm">
              <p className="basis-full font-medium text-muted sm:mr-2 sm:basis-auto">Share this post</p>
              <CopyButton label="Copy link" copiedMessage="Link is on your clipboard." value={url} />
              <ButtonLink href={shareX}>
                <SocialIcon name="x" className="size-3.5 shrink-0" />
                <span className="sr-only">Share on </span>
                X (Twitter)
              </ButtonLink>
              <ButtonLink href={shareLinkedIn}>
                <SocialIcon name="linkedin" className="size-3.5 shrink-0" />
                <span className="sr-only">Share on </span>
                LinkedIn
              </ButtonLink>
            </div>

            <p className="mt-4 text-sm text-muted">
              Found this useful? You can <Link href="/support">buy me a coffee</Link>{" "}
              <span aria-hidden="true">☕</span>
            </p>

            {related.length > 0 ? (
              <section aria-labelledby="related-title" className="mt-8 overflow-hidden rounded-card border border-rule text-sm">
                <div className="flex h-9 items-center justify-between gap-3 border-b border-rule bg-wash px-3">
                  <h2 id="related-title" className="font-semibold">
                    {relatedTitle}
                  </h2>
                  <Link href={topicHref} className="text-xs">
                    See all <span aria-hidden="true">→</span>
                  </Link>
                </div>
                <ul>
                  {related.map((other) => (
                    <li key={other.slug} className="border-b border-rule last:border-b-0">
                      <Link href={`/student-guide/${other.slug}`} className="flex items-baseline gap-3 px-3 py-2.5 hover:bg-wash">
                        <span className="font-mono text-xs text-muted tabular-nums">
                          {String(other.order).padStart(2, "0")}
                        </span>
                        <span className="min-w-0 flex-1 font-medium">{other.title}</span>
                        <span className="text-xs whitespace-nowrap text-muted tabular-nums">{other.readMinutes} min</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <nav aria-label="More posts" className="mt-8 grid grid-cols-2 border-y border-t-ink border-b-rule text-sm">
              <Neighbour label="Previous" post={post.prev} align="left" />
              <Neighbour label="Next" post={post.next} align="right" />
            </nav>
          </div>
        </article>

        <aside aria-label="On this page" className="sticky top-6 hidden lg:block">
          {hasToc ? (
            <>
              <p className="mb-1.5 text-xs font-medium text-muted">On this page</p>
              <PostToc toc={post.toc} />
            </>
          ) : null}
          <div className={hasToc ? "mt-3.5 border-t border-rule pt-2.5 text-sm" : "text-sm"}>
            <Link href="/student-guide">
              <span aria-hidden="true">← </span>All {all.length} posts
            </Link>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
