import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

export async function POST(request: Request) {
  const { image } = await request.json();

  if (!image) {
    return new Response(JSON.stringify({ error: "No image provided" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  // Strip data URL prefix to get raw base64
  const base64 = image.replace(/^data:image\/\w+;base64,/, "");
  const mediaType = image.match(/^data:(image\/\w+);/)?.[1] ?? "image/jpeg";

  const message = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 1024,
    messages: [
      {
        role: "user",
        content: [
          {
            type: "image",
            source: { type: "base64", media_type: mediaType, data: base64 },
          },
          {
            type: "text",
            text: `Look at this photo of lip products. Identify each product and return a JSON array.

Each item should have:
- "type": one of "liner", "lipstick", "gloss", "stain", or "balm"
- "brand": the brand name
- "shade": the shade name

Only return the JSON array, nothing else. If you can't identify a product clearly, make your best guess based on what's visible on the packaging. Example:
[{"type": "lipstick", "brand": "MAC", "shade": "Velvet Teddy"}]`,
          },
        ],
      },
    ],
  });

  const text =
    message.content[0].type === "text" ? message.content[0].text : "";

  try {
    // Extract JSON array from response (handle markdown code blocks)
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    const products = jsonMatch ? JSON.parse(jsonMatch[0]) : [];
    return new Response(JSON.stringify({ products }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch {
    return new Response(JSON.stringify({ products: [], raw: text }), {
      headers: { "Content-Type": "application/json" },
    });
  }
}
