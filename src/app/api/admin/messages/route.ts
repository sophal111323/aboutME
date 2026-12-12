import { NextRequest } from "next/server";
import { MessageStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { apiSuccess, handleApiError } from "@/lib/api-response";

export async function GET(request: NextRequest) {
  const guard = await requireAdmin();
  if (!guard.authorized) return guard.response;

  try {
    const { searchParams } = new URL(request.url);
    const statusParam = searchParams.get("status");
    const validStatuses = Object.values(MessageStatus);
    const status =
      statusParam && validStatuses.includes(statusParam as MessageStatus)
        ? (statusParam as MessageStatus)
        : undefined;

    const messages = await prisma.contactMessage.findMany({
      where: status ? { status } : undefined,
      orderBy: { createdAt: "desc" },
    });

    return apiSuccess(messages, 200, { total: messages.length });
  } catch (error) {
    return handleApiError(error, "GET /api/admin/messages");
  }
}
