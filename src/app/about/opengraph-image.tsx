import { ogContentType, ogSize, renderOg } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = `About ${site.name}, a generalist software engineer at Zomato`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    label: "About",
    kicker: site.name,
    title: "A generalist engineer who works wherever the problem is.",
    titleSize: 64,
    subtitle: "SDE 2 at Zomato, IIT Kanpur graduate and Codeforces Expert.",
    footerLeft: "shivambhadani.com/about",
    footerRight: "Jharkhand, India",
  });
}
