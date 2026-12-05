export type ChatMessage = { role: "user" | "assistant"; content: string };

type Provider = { name: string; url: string; key: string | undefined; model: string };

function providers(): Provider[] {
  const groq = "https://api.groq.com/openai/v1/chat/completions";
  return [
    { name: "groq", url: groq, key: process.env.GROQ_API_KEY, model: "openai/gpt-oss-120b" },
    { name: "groq", url: groq, key: process.env.GROQ_API_KEY, model: "openai/gpt-oss-20b" },
    {
      name: "openrouter",
      url: "https://openrouter.ai/api/v1/chat/completions",
      key: process.env.OPENROUTER_API_KEY,
      model: process.env.OPENROUTER_MODEL ?? "openrouter/free",
    },
  ];
}

function textStream(body: ReadableStream<Uint8Array>, onDone: (text: string) => void) {
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = "";
  let full = "";

  return body.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        buffer += decoder.decode(chunk, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          const data = line.trim().replace(/^data:\s*/, "");
          if (!line.trim().startsWith("data:") || data === "[DONE]") continue;
          try {
            const delta: string | undefined = JSON.parse(data).choices?.[0]?.delta?.content;
            if (delta) {
              full += delta;
              controller.enqueue(encoder.encode(delta));
            }
          } catch {}
        }
      },
      flush() {
        if (full) onDone(full);
      },
    }),
  );
}

export async function complete(system: string, messages: ChatMessage[], onDone: (text: string) => void) {
  for (const provider of providers()) {
    if (!provider.key) continue;
    try {
      const response = await fetch(provider.url, {
        method: "POST",
        headers: { Authorization: `Bearer ${provider.key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          model: provider.model,
          messages: [{ role: "system", content: system }, ...messages],
          max_tokens: 600,
          temperature: 0.2,
          stream: true,
        }),
        signal: AbortSignal.timeout(20000),
      });
      if (response.ok && response.body) return textStream(response.body, onDone);
      console.warn(`chat: ${provider.name} ${provider.model} returned ${response.status}`);
    } catch (error) {
      console.warn(`chat: ${provider.name} ${provider.model} failed`, error);
    }
  }
  return undefined;
}
