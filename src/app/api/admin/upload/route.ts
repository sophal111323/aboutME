import { NextRequest } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { saveUploadedImage } from "@/lib/storage";
import { apiError, apiSuccess, handleApiError } from "@/lib/api-response";

export async function POST(request: NextRequest) {
  const guard = await requireAdmin();
  if (!guard.authorized) return guard.response;

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return apiError("VALIDATION_ERROR", "No image file provided.", 400);
    }

    try {
      const saved = await saveUploadedImage(file);
      return apiSuccess(saved, 201);
    } catch (uploadErr) {
      const message =
        uploadErr instanceof Error ? uploadErr.message : "Invalid image file.";
      return apiError("INVALID_FILE", message, 400);
    }
  } catch (error) {
    return handleApiError(error, "POST /api/admin/upload");
  }
}
