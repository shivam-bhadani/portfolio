export type Area = { area: string; focus: string[] };

export const areas: Area[] = [
  {
    area: "Backend",
    focus: [
      "Distributed systems design",
      "Consistency, replication and partitioning",
      "Concurrency control and idempotent APIs",
      "Event streaming and async processing",
      "Query optimisation and indexing strategy",
    ],
  },
  {
    area: "Frontend",
    focus: [
      "Rendering performance and Core Web Vitals",
      "State management architecture",
      "Server-side rendering and streaming",
      "Real-time interfaces",
      "Accessible, scalable design systems",
    ],
  },
  {
    area: "Infrastructure",
    focus: [
      "Container orchestration and autoscaling",
      "Infrastructure as code",
      "Observability, tracing and SLOs",
      "Cloud networking and load balancing",
      "Reliability and cost engineering",
    ],
  },
  {
    area: "Algorithms",
    focus: [
      "Graph theory and dynamic programming",
      "Number theory and combinatorics",
      "Range-query data structures",
      "Complexity analysis and optimisation",
      "Problem decomposition under constraints",
    ],
  },
  {
    area: "AI",
    focus: [
      "LLM application architecture",
      "Retrieval-augmented generation",
      "Agents and tool use",
      "Evaluation and guardrails",
      "Prompt and context engineering",
    ],
  },
];
