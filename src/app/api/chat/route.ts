import { systemPrompt } from "@/lib/chat/knowledge";
import { complete, type ChatMessage } from "@/lib/chat/providers";

const maxMessages = 8;
const maxLength = 500;
const maxReplyLength = 2000;
const windowMs = 10 * 60 * 1000;
const maxPerWindow = 10;
const maxCacheEntries = 200;

const hits = new Map<string, number[]>();
const answers = new Map<string, string>();

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < windowMs);
  if (recent.length >= maxPerWindow) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return false;
}

function parse(body: unknown): ChatMessage[] | undefined {
  if (!body || typeof body !== "object" || !("messages" in body) || !Array.isArray(body.messages)) return;
  const messages = body.messages.slice(-maxMessages);
  if (messages.length === 0) return;
  const valid = messages.every(
    (message: unknown) =>
      !!message &&
      typeof message === "object" &&
      "role" in message &&
      "content" in message &&
      (message.role === "user" || message.role === "assistant") &&
      typeof message.content === "string" &&
      message.content.trim().length > 0 &&
      (message.role === "assistant" || message.content.length <= maxLength),
  );
  if (!valid || messages[messages.length - 1].role !== "user") return;
  return (messages as ChatMessage[]).map((message) =>
    message.role === "assistant" ? { ...message, content: message.content.slice(0, maxReplyLength) } : message,
  );
}

function cacheKey(messages: ChatMessage[]) {
  if (messages.length !== 1) return;
  return messages[0].content.toLowerCase().replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim();
}

function text(body: string | ReadableStream<Uint8Array>, status = 200) {
  return new Response(body, {
    status,
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (limited(ip)) return text("You've asked a lot of questions. Try again in a few minutes.", 429);

  let messages: ChatMessage[] | undefined;
  try {
    messages = parse(await request.json());
  } catch {}
  if (!messages) return text("Invalid request.", 400);

  const key = cacheKey(messages);
  const hit = key ? answers.get(key) : undefined;
  if (hit) return text(hit);

  const stream = await complete(systemPrompt(), messages, (answer) => {
    if (!key) return;
    if (answers.size >= maxCacheEntries) answers.delete(answers.keys().next().value!);
    answers.set(key, answer);
  });
  if (!stream) return text("Chat is busy right now. Try again later, or use the contact page.", 503);
  return text(stream);
}
