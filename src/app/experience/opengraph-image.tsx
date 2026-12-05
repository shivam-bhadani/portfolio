import { experiences } from "@/data/experiences";
import { ogContentType, ogSize, renderOg } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = `${site.name}'s engineering experience, from intern to SDE 2 at Zomato`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    label: "Experience",
    kicker: site.name,
    title: "From intern to SDE 2 at Zomato.",
    titleSize: 72,
    subtitle: "Engineering work across food delivery, fintech, e-commerce and developer tools.",
    footerLeft: "shivambhadani.com/experience",
    footerRight: `${experiences.length} companies`,
  });
}
