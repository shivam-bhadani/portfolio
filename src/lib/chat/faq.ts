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
      question: "What are Shivam's skills?",
      answer: `${site.name} is a generalist engineer, not tied to one stack. He works across backend, frontend, infrastructure, algorithms and AI: things like distributed systems, frontend performance, observability and LLM apps. More: ${new URL("/about", site.url)}`,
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
