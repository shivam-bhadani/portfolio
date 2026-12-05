import type { SocialName } from "@/components/SocialIcons";

export type Rating = { platform: string; icon: SocialName; title: string; maxRating: number; url?: string };
export type ContestResult = { contest: string; globalRank: number; note?: string };

export const codeforces: Rating = {
  platform: "Codeforces",
  icon: "codeforces",
  title: "Expert",
  maxRating: 1766,
  url: "https://codeforces.com/profile/shivambhadani_",
};

export const ratings: Rating[] = [
  codeforces,
  {
    platform: "CodeChef",
    icon: "codechef",
    title: "5 star",
    maxRating: 2029,
    url: "https://www.codechef.com/users/shivambhadani",
  },
  {
    platform: "LeetCode",
    icon: "leetcode",
    title: "Guardian",
    maxRating: 2315,
    url: "https://leetcode.com/u/shivambhadani/",
  },
];

export const contestResults: ContestResult[] = [
  { contest: "Codeforces Round 875 (Div. 2)", globalRank: 156 },
  { contest: "Codeforces Round 865 (Div. 2)", globalRank: 527 },
  { contest: "Google Kick Start 2022, Round G", globalRank: 617, note: "India 411" },
];

export const bestCodeforcesResult = contestResults
  .filter((result) => result.contest.startsWith("Codeforces"))
  .reduce((best, result) => (result.globalRank < best.globalRank ? result : best));
