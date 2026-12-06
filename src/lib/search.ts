const synonyms: Record<string, string[]> = {
  dp: ["dynamic programming"],
  cp: ["competitive programming", "codeforces"],
  dsa: ["data structures algorithms"],
  cv: ["resume"],
  resume: ["cv"],
  mail: ["email"],
  email: ["mail"],
  job: ["jobs", "placement", "hiring"],
  jobs: ["job", "placement", "hiring"],
  interview: ["interviews"],
  dark: ["theme"],
  light: ["theme"],
  twitter: ["x"],
  blog: ["articles", "medium"],
  chat: ["ai", "assistant", "bot"],
  bot: ["ai", "assistant", "chat"],
  work: ["experience"],
};

export function normalize(text: string) {
  return text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[’'`]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function words(text: string) {
  const normalized = normalize(text);
  return normalized ? normalized.split(" ") : [];
}

function withinOneEdit(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
      continue;
    }
    if (++edits > 1) return false;
    if (i + 1 < a.length && j + 1 < b.length && a[i] === b[j + 1] && a[i + 1] === b[j]) {
      i += 2;
      j += 2;
    } else if (a.length > b.length) i++;
    else if (b.length > a.length) j++;
    else {
      i++;
      j++;
    }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

function acronym(tokens: string[]) {
  return tokens.map((token) => token[0]).join("");
}

function termScore(term: string, tokens: string[], joined: string, fuzzy: boolean) {
  let best = 0;
  for (const token of tokens) {
    if (token === term) return 10;
    if (token.startsWith(term)) best = Math.max(best, 8);
    else if (term.length >= 3 && token.includes(term)) best = Math.max(best, 5);
    else if (fuzzy && term.length >= 4 && withinOneEdit(term, token.slice(0, term.length + 1))) best = Math.max(best, 4);
    else if (fuzzy && term.length >= 4 && withinOneEdit(term, token)) best = Math.max(best, 4);
  }
  if (!best && fuzzy && term.length >= 2 && acronym(tokens).includes(term)) best = 6;
  if (!best && fuzzy && term.length >= 3 && joined.includes(term)) best = 3;
  return best;
}

export type Field = { text: string; weight: number; fuzzy?: boolean };

export type Indexed = { fields: Array<{ tokens: string[]; joined: string; weight: number; fuzzy: boolean }> };

export function index(fields: Field[]): Indexed {
  return {
    fields: fields
      .filter((field) => field.text)
      .map((field) => {
        const tokens = words(field.text);
        return { tokens, joined: tokens.join(""), weight: field.weight, fuzzy: field.fuzzy ?? true };
      }),
  };
}

export function score(item: Indexed, query: string) {
  const terms = words(query);
  if (terms.length === 0) return 1;
  let total = 0;
  for (const term of terms) {
    const options = [[term], ...(synonyms[term] ?? []).map((synonym) => synonym.split(" "))];
    let best = 0;
    for (const field of item.fields) {
      for (const option of options) {
        const value = Math.min(...option.map((part) => termScore(part, field.tokens, field.joined, field.fuzzy)));
        best = Math.max(best, value * field.weight * (option[0] === term ? 1 : 0.8));
      }
    }
    if (best === 0) return 0;
    total += best;
  }
  const label = item.fields[0];
  if (label && label.tokens.join(" ").startsWith(terms.join(" "))) total += 15;
  return total;
}

export function highlight(text: string, query: string) {
  const terms = [...new Set(expand(query))].filter((term) => term.length >= 2).sort((x, y) => y.length - x.length);
  if (terms.length === 0) return [{ text, match: false }];
  const pattern = new RegExp(`(${terms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
  return text
    .split(pattern)
    .filter(Boolean)
    .map((part) => ({ text: part, match: terms.includes(part.toLowerCase()) }));
}

export function hasTerms(query: string) {
  return words(query).length > 0;
}

export function rankAll<T>(items: T[], indexed: Indexed[], query: string, minRatio = 0.35) {
  const scored = items
    .map((item, position) => ({ item, position, score: score(indexed[position], query) }))
    .filter((entry) => entry.score > 0);
  if (!query.trim()) return scored;
  scored.sort((a, b) => b.score - a.score || a.position - b.position);
  const top = scored[0]?.score ?? 0;
  return scored.filter((entry) => entry.score >= top * minRatio);
}

export function expand(query: string) {
  return words(query).flatMap((term) => [term, ...(synonyms[term] ?? []).flatMap((synonym) => synonym.split(" "))]);
}

export function snippet(text: string, query: string, radius = 70) {
  const lower = text.toLowerCase();
  const positions = expand(query)
    .filter((term) => term.length >= 2)
    .map((term) => lower.search(new RegExp(`\\b${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`)))
    .filter((position) => position >= 0);
  if (positions.length === 0) return text.length > radius * 2 ? `${text.slice(0, radius * 2).trimEnd()}…` : text;
  const at = Math.min(...positions);
  const start = Math.max(0, text.lastIndexOf(" ", Math.max(0, at - radius)) + 1);
  const endSpace = text.indexOf(" ", Math.min(text.length, at + radius));
  const end = endSpace === -1 ? text.length : endSpace;
  return `${start > 0 ? "…" : ""}${text.slice(start, end).trim()}${end < text.length ? "…" : ""}`;
}
