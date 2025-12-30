import { google } from "@ai-sdk/google";
import { streamText } from "ai";

export const runtime = "edge";
export const maxDuration = 30;

export async function POST(req: Request) {
  const body = await req.json();
  console.log("REQ BODY:", body); // 🔴 DEBUG

  const result = streamText({
    model: google("gemini-2.0-flash"),
    messages: body.messages,
  });

  return result.toUIMessageStreamResponse();
}
