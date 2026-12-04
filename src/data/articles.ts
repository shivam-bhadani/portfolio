export type Article = {
  title: string;
  url: string;
  topic: string;
  summary: string;
  summaryIsDraft: boolean;
  covers?: string[];
};

export const featuredArticle: Article = {
  title: "System design for beginners: everything you need in one article",
  url: "https://medium.com/@shivambhadani_/system-design-for-beginners-everything-you-need-in-one-article-c74eb702540b",
  topic: "System design",
  summary: "One long read covering the building blocks interviewers expect you to know, in the order you should learn them.",
  summaryIsDraft: true,
  covers: [],
};

export const articles: Article[] = [
  {
    title: "Getting started with CI/CD: GitHub Actions for new developers",
    url: "https://medium.com/@shivambhadani_/getting-started-with-ci-cd-an-introductory-guide-to-github-actions-for-new-developers-f216d87f4dab",
    topic: "DevOps · CI/CD",
    summary: "Write your first pipeline that tests and deploys on every push.",
    summaryIsDraft: true,
  },
  {
    title: "Learn AWS VPC in one article",
    url: "https://medium.com/@shivambhadani_/aws-part-5-learn-complete-aws-vpc-in-just-one-article-5ffe34888a5c",
    topic: "AWS · Networking",
    summary: "Subnets, route tables, gateways and security groups, built up one piece at a time.",
    summaryIsDraft: true,
  },
  {
    title: "Building an RPC client and server in Go",
    url: "https://medium.com/@shivambhadani_/introduction-to-rpc-in-go-building-rpc-client-and-server-with-golang-5794675e9a12",
    topic: "Go · RPC",
    summary: "What RPC is and how it differs from REST, with a working Go client and server.",
    summaryIsDraft: true,
  },
  {
    title: "Step-by-step: your first AWS Auto Scaling Group",
    url: "https://medium.com/@shivambhadani_/aws-part-4-step-by-step-guide-to-create-your-first-aws-auto-scaling-group-826c1effc0ec",
    topic: "AWS · Scaling",
    summary: "Launch templates, scaling policies and health checks, set up from the console.",
    summaryIsDraft: true,
  },
  {
    title: "Understanding TCP by building a TCP server in C",
    url: "https://medium.com/@shivambhadani_/understanding-tcp-and-building-our-own-tcp-server-in-c-language-8de9d9de78ef",
    topic: "Networking · C",
    summary: "The handshake, sockets and system calls, ending with a server you write yourself.",
    summaryIsDraft: true,
  },
];
