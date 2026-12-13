import { notFound } from "next/navigation";
import { getAllPosts, getPost } from "@/lib/posts";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Student guide post by Shivam Bhadani";
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const total = getAllPosts().length;
  return renderOg({
    label: "Student guide",
    kicker: `Post ${post.order} of ${total} · ${post.topic}`,
    title: post.title,
    titleSize: 60,
    footerLeft: "shivambhadani.com/student-guide",
    footerRight: `${post.readMinutes} min read`,
  });
}
