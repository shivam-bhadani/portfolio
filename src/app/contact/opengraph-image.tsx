import { ogContentType, ogSize, renderOg } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = `Contact ${site.name} about hiring`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    label: "Contact",
    kicker: site.name,
    title: "Hiring? I’d like to hear about it.",
    titleSize: 72,
    subtitle: "Software Development Engineer 2 at Zomato. Reach me by email, LinkedIn or X.",
    footerLeft: "shivambhadani.com/contact",
    footerRight: "Gurugram, India",
  });
}
