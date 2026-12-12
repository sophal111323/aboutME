import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { messageStatusUpdateSchema } from "@/validations";
import { apiSuccess, handleApiError } from "@/lib/api-response";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdmin();
  if (!guard.authorized) return guard.response;

  try {
    const { id } = await context.params;
    const body = await request.json();
    const parsed = messageStatusUpdateSchema.parse(body);

    const updated = await prisma.contactMessage.update({
      where: { id },
      data: {
        status: parsed.status,
        ...(parsed.status === "REPLIED" ? { repliedAt: new Date() } : {}),
      },
    });

    return apiSuccess(updated);
  } catch (error) {
    return handleApiError(error, "PATCH /api/admin/messages/[id]");
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdmin();
  if (!guard.authorized) return guard.response;

  try {
    const { id } = await context.params;
    await prisma.contactMessage.delete({ where: { id } });
    return apiSuccess({ deleted: true, id });
  } catch (error) {
    return handleApiError(error, "DELETE /api/admin/messages/[id]");
  }
}
