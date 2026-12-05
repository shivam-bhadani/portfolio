import { getAllPosts, topics } from "@/lib/posts";
import { ogContentType, ogSize, renderOg } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = `Student guide by ${site.name}: placement prep for college students`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    label: "Student guide",
    kicker: `${getAllPosts().length} posts · ${topics.length} topics`,
    title: "Placement prep and engineering basics, without learning them the hard way.",
    titleSize: 64,
    subtitle:
      "Placements, DSA, competitive programming, backend development and the off-campus job hunt, for college students.",
    footerLeft: "shivambhadani.com/student-guide",
    footerRight: `By ${site.name}`,
  });
}
