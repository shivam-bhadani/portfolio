export type Topic = "Interviews" | "Job search" | "DSA" | "Competitive programming" | "Backend";

export const topics: Topic[] = ["Interviews", "Job search", "DSA", "Competitive programming", "Backend"];

export function topicSlug(topic: Topic) {
  return topic.toLowerCase().replace(/\s+/g, "-");
}
