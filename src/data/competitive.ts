export type Rating = { platform: string; title: string; maxRating: number; url?: string };
export type ContestResult = { contest: string; globalRank: number; note?: string };

export const ratings: Rating[] = [
  { platform: "Codeforces", title: "Expert", maxRating: 1766, url: "https://codeforces.com/profile/shivambhadani_" },
  { platform: "CodeChef", title: "5 star", maxRating: 2029, url: "https://www.codechef.com/users/shivambhadani" },
  { platform: "LeetCode", title: "Guardian", maxRating: 2315, url: "https://leetcode.com/u/shivambhadani/" },
];

export const contestResults: ContestResult[] = [
  { contest: "Codeforces Round 875 (Div. 2)", globalRank: 156 },
  { contest: "Codeforces Round 865 (Div. 2)", globalRank: 527 },
  { contest: "Google Kick Start 2022, Round G", globalRank: 617, note: "India 411" },
];
