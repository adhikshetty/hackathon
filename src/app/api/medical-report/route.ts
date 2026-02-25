import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { sessionChart } from "@/lib/schema";
import { eq } from "drizzle-orm";
import OpenAI from "openai";
import { env } from "@/env";

const openai = new OpenAI({ apiKey: env.openaiApiKey });

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { sessionId } = body;

    const session = await db.query.sessionChart.findFirst({
      where: eq(sessionChart.sessionId, sessionId)
    });

    if (!session) {
      return NextResponse.json({ error: "Session not found" }, { status: 404 });
    }

    const prompt = `
You are a medical scribe. Given the following conversation transcript, produce a JSON medical report with:
- agent_name: string
- chief_complaint: string
- duration: string
- symptoms: string[]
- diagnosis: string
- treatment_plan: string
- follow_up: string
- notes: string

Transcript: ${JSON.stringify(session.transcript || [])}
    `;

    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        { role: "system", content: "You are a medical report generator. Output only valid JSON." },
        { role: "user", content: prompt }
      ]
    });

    const reportText = completion.choices[0]?.message?.content || "{}";
    const report = JSON.parse(reportText);

    return NextResponse.json(report);
  } catch (error) {
    console.error("Error generating report:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
