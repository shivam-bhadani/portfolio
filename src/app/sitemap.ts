import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";
import { site } from "@/lib/site";

const pages = ["/", "/about", "/experience", "/student-guide", "/contact", "/support"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((path) => ({ url: new URL(path, site.url).toString() })),
    ...getAllPosts().map((post) => ({
      url: new URL(`/student-guide/${post.slug}`, site.url).toString(),
      lastModified: post.updated,
    })),
  ];
}
