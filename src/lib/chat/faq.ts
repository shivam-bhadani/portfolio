import { codeforces } from "@/data/competitive";
import { experiences } from "@/data/experiences";
import { site } from "@/lib/site";

export type Faq = { question: string; answer: string };

export function faqs(): Faq[] {
  const current = experiences[0];
  return [
    {
      question: "Where does Shivam work?",
      answer: `${site.name} is a ${current.roles[0].title} at ${current.company}, working across backend, frontend, infrastructure and AI. Recent work there includes ${current.summary.charAt(0).toLowerCase()}${current.summary.slice(1)}`,
    },
    {
      question: "Where has Shivam worked before?",
      answer: `Before ${current.company}, ${site.name} worked at ${experiences
        .slice(1)
        .map((experience) => experience.company)
        .join(", ")}. Details: ${new URL("/experience", site.url)}`,
    },
    {
      question: "Competitive programming?",
      answer: `${site.name} is a Codeforces ${codeforces.title} with a max rating of ${codeforces.maxRating}, and spent a lot of college at IIT Kanpur on competitive programming. More: ${new URL("/about", site.url)}`,
    },
    {
      question: "How can I contact Shivam?",
      answer: `Email ${site.email}, or reach out on LinkedIn (${site.linkedin}) or X (${site.x}).`,
    },
  ];
}
