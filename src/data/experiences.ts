export type Role = {
  title: string;
  start: string;
  end?: string;
  work: string[];
};

export type Experience = {
  id: string;
  company: string;
  shortName?: string;
  summary: string;
  roles: Role[];
};

export const experiences: Experience[] = [
  {
    id: "zomato",
    summary: "Support platform infrastructure: a zero-downtime region migration, database re-sharding and peak-traffic readiness.",
    company: "Zomato",
    roles: [
      {
        title: "Software Development Engineer 2",
        start: "2026-01",
        work: [
          "**Led the migration** of Zomato Chat Support infrastructure from **AWS** ap-southeast-1 to ap-south-1, including **MongoDB**, **RDS**, **OpenSearch**, **DynamoDB**, **SQS**, and **ECS** with **zero downtime**",
          "Architected and executed a **selective migration** on a shared Zomato–Blinkit platform, isolating and migrating only Zomato workloads while keeping Blinkit fully operational, resulting in **20% reduction in overall infrastructure costs**",
          "Implemented **MongoDB sharding** to restructure database from 3× M80 replica set to a 4-shard M40 architecture, improving horizontal scalability and **reducing monthly infrastructure cost by 43%**",
        ],
      },
      {
        title: "Software Development Engineer 1",
        start: "2025-01",
        end: "2026-01",
        work: [
          "**Owned New Year readiness** for all services within the Nugget team at Zomato by load-testing and scaling infrastructure (**RDS MySQL**, **MongoDB**, **DynamoDB**, **OpenSearch**, **ECS**, **Redis**, **MQTT**), enabling smooth handling of **peak traffic** during the highest-demand event",
          "Contributed to the development of a **no-code AI Bot Builder**, currently powering Blinkit’s customer support automation, handling **10K+ daily requests** with high reliability",
          "Built a **Shift Management System** in **Golang**, **MongoDB**, and **Redis** with bulk roster uploads, real-time attendance tracking, and compliance analytics, increasing **workforce planning accuracy by 60%** and saving **20 hours/week** in manual effort",
          "Built an **event-driven analytics pipeline** that delivered insights on productivity hours, late logins, and no-shows, contributing to a **25% improvement in shift adherence**",
          "**Re-engineered the Support Executive Assignment** logic, resulting in improved executive utilization",
        ],
      },
    ],
  },
  {
    id: "nuvama",
    summary: "Reporting APIs and automated PnL, holdings and insurance reports for a trading platform.",
    company: "Nuvama Wealth",
    roles: [
      {
        title: "Software Developer",
        start: "2024-06",
        end: "2024-12",
        work: [
          "Built **Spring Boot** APIs for **PnL, holdings and insurance reports** in a fintech trading environment",
          "**Automated report generation** in Excel with **Apache POI**, and in PDF with **OpenPDF** and **iText**",
          "Used **MongoDB** and **PostgreSQL** for persistent data, and **Redis** for caching",
          "Built the **React** frontend with a clean architecture for modularity and maintainability",
        ],
      },
    ],
  },
  {
    id: "airblack",
    summary: "The payment system and APIs for an e-commerce platform, plus its landing pages.",
    company: "Airblack",
    roles: [
      {
        title: "Fullstack Intern",
        start: "2024-03",
        end: "2024-06",
        work: [
          "Built a **payment system** in **Node.js** for an e-commerce platform, integrating **Stripe** and **Razorpay**",
          "Designed and implemented REST APIs in **Node.js** between frontend and backend",
          "Deployed and ran application code on **AWS ECS**",
          "Built responsive landing pages with **Next.js** and **Tailwind CSS**",
        ],
      },
    ],
  },
  {
    id: "codenation",
    summary: "A modular chatbot kit for a Chrome extension, with a lip-synced 3D avatar.",
    company: "Trilogy Innovations (CodeNation)",
    shortName: "CodeNation",
    roles: [
      {
        title: "Software Development Engineer Intern",
        start: "2023-05",
        end: "2023-07",
        work: [
          "Built a **modular React chatbot kit** for a Chrome extension, with customizable, extendable features",
          "**Raised user engagement by 30%** by integrating a Polywink-generated 3D avatar",
          "Added a **WebSocket** connection for audio and viseme data, for **realistic lip-sync** on the avatar",
          "**Cut bundle size by 20%** with **Webpack** code splitting",
        ],
      },
    ],
  },
];

export function companyPeriod(experience: Experience) {
  const newest = experience.roles[0];
  const oldest = experience.roles[experience.roles.length - 1];
  return { start: oldest.start, end: newest.end };
}
