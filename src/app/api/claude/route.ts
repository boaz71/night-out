import { NextRequest, NextResponse } from "next/server";
import { askClaude } from "@/lib/claude";

export async function POST(request: NextRequest) {
  try {
    const { prompt, maxTokens } = await request.json();

    if (!prompt) {
      return NextResponse.json({ error: "Missing prompt" }, { status: 400 });
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: "ANTHROPIC_API_KEY not configured" },
        { status: 500 }
      );
    }

    const text = await askClaude(prompt, maxTokens || 2000);
    return NextResponse.json({ text });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
