---
title: "Some tips to ace your DSA interviews"
order: 2
topic: "Interviews"
description: "Seven habits for DSA interviews: readable code, small functions, asking for hints, explaining as you write, and skipping brute force."
updated: "2026-12-05"
---

Solving the problem is only part of a DSA interview. The interviewer is also judging how you write code and how you think out loud. These seven habits cover both, and the last one saves you the time you need to finish.

## 1. Use descriptive names

Name variables and functions for what they hold or do. Avoid names like `i`, `j`, `x` and `y`. Compare two versions of the same loop:

```cpp
int x = INT_MAX, y = 0;
for (int p : prices) {
    x = min(x, p);
    y = max(y, p - x);
}
```

```cpp
int minPrice = INT_MAX, maxProfit = 0;
for (int price : prices) {
    minPrice = min(minPrice, price);
    maxProfit = max(maxProfit, price - minPrice);
}
```

The second version needs no explanation. The interviewer can follow it while you speak.

## 2. Don't repeat code

If the same logic appears twice, never copy and paste it. Move it into a function and call that function from both places.

Repeated code is harder to read, and when you find a bug in it, you have to fix it in two places during the interview.

## 3. Keep the main function short

Don't put the whole solution in one long function. Break it into small functions, one per task, and call them from your main function.

The main function then reads like a summary of your approach, which makes it easy to walk the interviewer through it.

## 4. Use a struct instead of nested types

Avoid complicated types like `pair<int, pair<int, int>>`. Nobody remembers what `.second.first` means. Define a `struct` with descriptive field names instead:

```cpp
pair<int, pair<int, int>> cell = {0, {row, col}};
int currentRow = cell.second.first;
```

```cpp
struct Cell {
    int distance;
    int row;
    int col;
};

Cell cell = {0, row, col};
int currentRow = cell.row;
```

## 5. Ask for a hint when you are stuck

If you can't think of any approach, ask for a hint. Most interviewers don't mind giving a small one. Sitting in silence until time runs out is worse than using a hint and solving the problem.

## 6. Explain while you code

Don't write code silently. Explain each line as you write it.

The interviewer can only judge what they can follow. If you explain as you go, they see your thinking, and they can stop you early if you are heading the wrong way.

## 7. Don't code the brute force

Don't spend time coding a brute-force solution and then the optimized one. A brute-force solution earns no marks in an interview; you get selected on your optimized solution. Coding the brute force only takes time away from later questions.

Instead, as soon as you get the question, describe the brute-force approach out loud in under a minute. Then spend all your remaining time explaining and coding the optimized solution.

All the best for your DSA interviews.
