import { areas } from "@/data/areas";
import { contestResults, ratings } from "@/data/competitive";
import { experiences } from "@/data/experiences";
import { formatMonth } from "@/lib/dates";
import { getSearchSections } from "@/lib/posts";
import { site } from "@/lib/site";

export type SearchEntry = { href: string; title: string; heading?: string; text: string };

function plain(text: string) {
  return text.replace(/\*\*/g, "");
}

function experienceEntries(): SearchEntry[] {
  return experiences.map((experience) => ({
    href: `/experience#${experience.id}`,
    title: "Experience",
    heading: experience.company,
    text: [
      experience.summary,
      ...experience.roles.map(
        (role) =>
          `${role.title}, ${formatMonth(role.start)} to ${role.end ? formatMonth(role.end) : "now"}. ${role.work.map(plain).join(". ")}.`,
      ),
    ].join(" "),
  }));
}

function aboutEntries(): SearchEntry[] {
  return [
    {
      href: "/about",
      title: "About",
      heading: "Background",
      text: `${site.name}, Software Development Engineer 2 at Zomato. Based in ${site.location}, from Jharkhand, India. Graduated from IIT Kanpur. Generalist engineer working across backend, frontend, infrastructure and AI. Hobbies: anime and football.`,
    },
    {
      href: "/about#cp-title",
      title: "About",
      heading: "Competitive programming",
      text: [
        ...ratings.map((rating) => `${rating.platform} ${rating.title}, max rating ${rating.maxRating}.`),
        ...contestResults.map((result) => `${result.contest}: global rank ${result.globalRank}.`),
      ].join(" "),
    },
    {
      href: "/about#areas-title",
      title: "About",
      heading: "What I work on",
      text: areas.map((area) => `${area.area}: ${area.focus.join(", ")}.`).join(" "),
    },
  ];
}

export function getSearchIndex(): SearchEntry[] {
  return [
    ...experienceEntries(),
    ...aboutEntries(),
    ...getSearchSections().map((section) => ({
      href: `/student-guide/${section.slug}${section.id ? `#${section.id}` : ""}`,
      title: section.title,
      heading: section.heading,
      text: section.text,
    })),
  ];
}
