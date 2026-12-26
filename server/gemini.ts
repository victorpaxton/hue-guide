const endpoint = "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions";

export async function complete(system: string, input: string, maxTokens: number): Promise<string> {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key) throw new Error("AI not configured");
  const response = await fetch(endpoint, {
    method: "POST",
    signal: AbortSignal.timeout(24000),
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
      max_tokens: maxTokens,
      messages: [{ role: "system", content: system }, { role: "user", content: input }],
    }),
  });
  // Never forward upstream errors, headers or credentials to the caller.
  if (!response.ok) throw new Error("AI request failed");
  const data = await response.json();
  const text: unknown = data?.choices?.[0]?.message?.content;
  if (typeof text !== "string") throw new Error("Missing AI response");
  return text.trim();
}
