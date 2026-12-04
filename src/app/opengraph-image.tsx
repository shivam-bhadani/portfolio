import { ogContentType, ogSize, renderOg } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = `${site.name}, generalist engineer at Zomato`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    label: "Software engineer",
    title: site.name,
    titleSize: 72,
    subtitle: "Generalist engineer at Zomato. Backend, frontend, infrastructure and AI. Codeforces Expert.",
    footerLeft: "shivambhadani.com",
    footerRight: "IIT Kanpur",
  });
}
