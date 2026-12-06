import { getAllPosts, topics } from "@/lib/posts";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const pages = [
  {
    path: "/about",
    title: "About",
    description:
      "Software Development Engineer 2 at Zomato and IIT Kanpur graduate, working across backend, frontend, infrastructure and AI. Codeforces Expert.",
  },
  {
    path: "/experience",
    title: "Experience",
    description:
      "Engineering work at Zomato, Nuvama Wealth, Airblack and Trilogy Innovations (CodeNation), across food delivery, fintech, e-commerce and developer tools.",
  },
  {
    path: "/student-guide",
    title: "Student guide",
    description:
      "Short, practical posts on placements, DSA, competitive programming, backend development and the off-campus job hunt, for college students.",
  },
  {
    path: "/contact",
    title: "Contact",
    description: "Reach Shivam Bhadani by email, LinkedIn or X.",
  },
  {
    path: "/support",
    title: "Support",
    description: "Optional ways to thank Shivam Bhadani for his free writing: UPI from India, GitHub Sponsors from anywhere.",
  },
];

function link(path: string, title: string, description: string) {
  return `- [${title}](${new URL(path, site.url).toString()}): ${description}`;
}

export function GET() {
  const posts = getAllPosts();
  const sections = topics.flatMap((topic) => {
    const inTopic = posts.filter((post) => post.topic === topic);
    if (inTopic.length === 0) return [];
    return [
      `## Student guide: ${topic}`,
      "",
      ...inTopic.map((post) => link(`/student-guide/${post.slug}`, post.title, post.description)),
      "",
    ];
  });

  const body = [
    `# ${site.name}`,
    "",
    "> Software engineer at Zomato, working across backend, frontend, infrastructure and AI. IIT Kanpur graduate and Codeforces Expert. Outside work, writes a free student guide on placements, DSA, competitive programming and backend development.",
    "",
    "## Pages",
    "",
    ...pages.map((page) => link(page.path, page.title, page.description)),
    "",
    ...sections,
    "## Profiles",
    "",
    `- [GitHub](${site.github})`,
    `- [LinkedIn](${site.linkedin})`,
    `- [X](${site.x})`,
    `- [Medium](${site.medium})`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
