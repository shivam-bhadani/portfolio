export type Topic = "Interviews" | "Job search" | "DSA" | "Competitive programming";

export const topics: Topic[] = ["Interviews", "Job search", "DSA", "Competitive programming"];

export function topicSlug(topic: Topic) {
  return topic.toLowerCase().replace(/\s+/g, "-");
}
