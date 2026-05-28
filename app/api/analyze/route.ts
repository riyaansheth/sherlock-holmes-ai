import { NextRequest } from "next/server";
import { OPENAI_TEXT_MODEL, OPENAI_VISION_MODEL, getOpenAIClient } from "@/lib/openai";
import { buildUserPrompt, REPORT_SCHEMA_PROMPT, SHERLOCK_SYSTEM_PROMPT } from "@/lib/prompts";

export const runtime = "nodejs";

const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);

type AnalyzeBody = {
  text?: string;
  image?: {
    dataUrl: string;
    type: string;
    size: number;
    name?: string;
  } | null;
};

function validateImage(image: AnalyzeBody["image"]) {
  if (!image) {
    return;
  }

  if (!ALLOWED_IMAGE_TYPES.has(image.type)) {
    throw new Error("Unsupported image type. Use PNG, JPEG, or WebP.");
  }

  if (image.size > MAX_IMAGE_BYTES) {
    throw new Error("Image is too large. Maximum file size is 8MB.");
  }

  if (!image.dataUrl.startsWith(`data:${image.type};base64,`)) {
    throw new Error("Invalid image payload.");
  }
}

export async function POST(request: NextRequest) {
  if (!process.env.OPENAI_API_KEY) {
    return Response.json(
      { error: "OPENAI_API_KEY is missing. Add it to .env.local." },
      { status: 500 }
    );
  }

  let body: AnalyzeBody;
  try {
    body = (await request.json()) as AnalyzeBody;
    validateImage(body.image);
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Invalid request body." },
      { status: 400 }
    );
  }

  const text = body.text?.trim() || "";
  const hasImage = Boolean(body.image?.dataUrl);

  if (!text && !hasImage) {
    return Response.json(
      { error: "Provide an image, screenshot, pasted text, or chat transcript." },
      { status: 400 }
    );
  }

  const content: Array<
    | { type: "text"; text: string }
    | { type: "image_url"; image_url: { url: string; detail: "high" } }
  > = [
    {
      type: "text",
      text: `${buildUserPrompt(hasImage, text)}\n\n${REPORT_SCHEMA_PROMPT}`
    }
  ];

  if (body.image?.dataUrl) {
    content.push({
      type: "image_url",
      image_url: {
        url: body.image.dataUrl,
        detail: "high"
      }
    });
  }

  try {
    const openai = getOpenAIClient();
    const stream = await openai.chat.completions.create({
      model: hasImage ? OPENAI_VISION_MODEL : OPENAI_TEXT_MODEL,
      stream: true,
      response_format: { type: "json_object" },
      temperature: 0.35,
      messages: [
        { role: "system", content: SHERLOCK_SYSTEM_PROMPT },
        { role: "user", content }
      ]
    });

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            const token = chunk.choices[0]?.delta?.content;
            if (token) {
              controller.enqueue(encoder.encode(token));
            }
          }
          controller.close();
        } catch (error) {
          controller.error(error);
        }
      }
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store"
      }
    });
  } catch (error) {
    return Response.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "The analysis engine failed to respond."
      },
      { status: 500 }
    );
  }
}
