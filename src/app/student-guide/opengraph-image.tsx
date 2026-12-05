import { getAllPosts, topics } from "@/lib/posts";
import { ogContentType, ogSize, renderOg } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = `Student guide by ${site.name}: placement prep for college students in India`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    label: "Student guide",
    kicker: `${getAllPosts().length} posts · ${topics.length} topics`,
    title: "Placement prep, without learning it the hard way.",
    titleSize: 64,
    subtitle: "Placements, DSA, competitive programming and the off-campus job hunt, for college students in India.",
    footerLeft: "shivambhadani.com/student-guide",
    footerRight: `By ${site.name}`,
  });
}
