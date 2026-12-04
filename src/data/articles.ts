export type Article = {
  title: string;
  url: string;
  topic: string;
};

export type FeaturedArticle = Article & {
  summary: string;
  sections: number;
  covers: string[];
};

export const featuredArticle: FeaturedArticle = {
  title: "System design for beginners: everything you need in one article",
  url: "https://medium.com/@shivambhadani_/system-design-for-beginners-everything-you-need-in-one-article-c74eb702540b",
  topic: "System design",
  summary:
    "From servers, scaling and databases to caching, Kafka, consistency and proxies, ending with a method for solving any system design problem.",
  sections: 26,
  covers: [
    "Scaling",
    "CAP theorem",
    "Database sharding",
    "SQL vs NoSQL",
    "Microservices",
    "Load balancers",
    "Caching",
    "CDN",
    "Message brokers",
    "Kafka",
    "Event-driven architecture",
    "Consistency",
    "Consistent hashing",
    "Proxies",
  ],
};

export const articles: Article[] = [
  {
    title: "Getting started with CI/CD: GitHub Actions for new developers",
    url: "https://medium.com/@shivambhadani_/getting-started-with-ci-cd-an-introductory-guide-to-github-actions-for-new-developers-f216d87f4dab",
    topic: "DevOps · CI/CD",
  },
  {
    title: "Learn AWS VPC in one article",
    url: "https://medium.com/@shivambhadani_/aws-part-5-learn-complete-aws-vpc-in-just-one-article-5ffe34888a5c",
    topic: "AWS · Networking",
  },
  {
    title: "Building an RPC client and server in Go",
    url: "https://medium.com/@shivambhadani_/introduction-to-rpc-in-go-building-rpc-client-and-server-with-golang-5794675e9a12",
    topic: "Go · RPC",
  },
  {
    title: "Step-by-step: your first AWS Auto Scaling Group",
    url: "https://medium.com/@shivambhadani_/aws-part-4-step-by-step-guide-to-create-your-first-aws-auto-scaling-group-826c1effc0ec",
    topic: "AWS · Scaling",
  },
  {
    title: "Understanding TCP by building a TCP server in C",
    url: "https://medium.com/@shivambhadani_/understanding-tcp-and-building-our-own-tcp-server-in-c-language-8de9d9de78ef",
    topic: "Networking · C",
  },
];
