import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { sessionChart } from "@/lib/schema";
import { currentUser } from "@clerk/nextjs/server";
import { eq, desc } from "drizzle-orm";
import { randomUUID } from "crypto";

export async function GET(req: NextRequest) {
  try {
    const clerkUser = await currentUser();
    if (!clerkUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const sessionId = searchParams.get("sessionId");

    if (sessionId) {
      const session = await db.query.sessionChart.findFirst({
        where: eq(sessionChart.sessionId, sessionId)
      });
      return NextResponse.json(session);
    }

    const sessions = await db.query.sessionChart.findMany({
      orderBy: [desc(sessionChart.createdAt)]
    });

    return NextResponse.json(sessions);
  } catch (error) {
    console.error("Error fetching sessions:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const clerkUser = await currentUser();
    if (!clerkUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { doctorType } = body;

    const newSession = await db.insert(sessionChart).values({
      userId: 1,
      sessionId: randomUUID(),
      doctorType: doctorType,
      status: "pending"
    }).returning();

    return NextResponse.json(newSession[0]);
  } catch (error) {
    console.error("Error creating session:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
