export type Experience = {
  id: string;
  company: string;
  role: string;
  start: string;
  end?: string;
  work: string[];
};

export const experiences: Experience[] = [
  {
    id: "zomato",
    company: "Zomato",
    role: "Software Development Engineer 2",
    start: "2025-01",
    work: [],
  },
  {
    id: "nuvama",
    company: "Nuvama Wealth",
    role: "Software Developer",
    start: "2024-06",
    end: "2024-12",
    work: [
      "Built Spring Boot APIs for PnL, holdings and insurance reports in a fintech trading environment",
      "Automated report generation in Excel with Apache POI, and in PDF with OpenPDF and iText",
      "Used MongoDB and PostgreSQL for persistent data, and Redis for caching",
      "Built the React frontend with a clean architecture for modularity and maintainability",
    ],
  },
  {
    id: "airblack",
    company: "Airblack",
    role: "Fullstack Intern",
    start: "2024-03",
    end: "2024-06",
    work: [
      "Built a payment system in Node.js for an e-commerce platform, integrating Stripe and Razorpay",
      "Designed and implemented REST APIs in Node.js between frontend and backend",
      "Deployed and ran application code on AWS ECS",
      "Built responsive landing pages with Next.js and Tailwind CSS",
    ],
  },
  {
    id: "codenation",
    company: "Trilogy Innovations (CodeNation)",
    role: "Software Development Engineer Intern",
    start: "2023-05",
    end: "2023-07",
    work: [
      "Built a modular React chatbot kit for a Chrome extension, with customizable, extendable features",
      "Raised user engagement by 30% by integrating a Polywink-generated 3D avatar",
      "Added a WebSocket connection for audio and viseme data, for realistic lip-sync on the avatar",
      "Cut bundle size by 20% with Webpack code splitting",
    ],
  },
];
