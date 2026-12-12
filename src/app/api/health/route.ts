import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return NextResponse.json(
      {
        success: true,
        data: {
          status: "healthy",
          database: "connected",
          timestamp: new Date().toISOString(),
        },
      },
      {
        status: 200,
        headers: { "Cache-Control": "no-store" },
      }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        data: {
          status: "degraded",
          database: "disconnected",
          timestamp: new Date().toISOString(),
        },
        error: {
          code: "DB_CONNECTION_ERROR",
          message: "Database service unavailable.",
        },
      },
      {
        status: 503,
        headers: { "Cache-Control": "no-store" },
      }
    );
  }
}
