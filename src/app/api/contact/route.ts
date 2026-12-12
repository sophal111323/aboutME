import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { contactMessageSchema } from "@/validations";
import { sanitizeText } from "@/lib/sanitize";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { apiError, apiSuccess, handleApiError } from "@/lib/api-response";
import { logger } from "@/lib/logger";

const MAX_BODY_BYTES = 16 * 1024; // 16KB cap to prevent payload DoS

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get("content-type") || "";
    if (!contentType.toLowerCase().includes("application/json")) {
      return apiError(
        "UNSUPPORTED_MEDIA_TYPE",
        "Content-Type must be application/json.",
        415
      );
    }

    const contentLength = Number(request.headers.get("content-length") || 0);
    if (contentLength > MAX_BODY_BYTES) {
      return apiError(
        "PAYLOAD_TOO_LARGE",
        "Request payload exceeds the allowed size limit.",
        413
      );
    }

    const ip = getClientIp(request);
    const rate = checkRateLimit(`contact:${ip}`, 5, 60 * 60 * 1000); // 5 per hour

    if (!rate.allowed) {
      return apiError(
        "RATE_LIMITED",
        `Too many messages sent. Please try again in ${Math.ceil(rate.retryAfterSeconds / 60)} minutes.`,
        429
      );
    }

    const rawText = await request.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
      return apiError(
        "PAYLOAD_TOO_LARGE",
        "Request payload exceeds the allowed size limit.",
        413
      );
    }

    let body: Record<string, unknown>;
    try {
      body = JSON.parse(rawText);
    } catch {
      return apiError("INVALID_JSON", "Malformed JSON request body.", 400);
    }

    // Silent honeypot check for automated spam bots
    if (typeof body?.website === "string" && body.website.trim().length > 0) {
      logger.warn("Contact honeypot triggered", { ip });
      return apiSuccess({ id: "accepted", createdAt: new Date().toISOString() }, 201);
    }

    const parsed = contactMessageSchema.parse(body);

    const created = await prisma.contactMessage.create({
      data: {
        name: sanitizeText(parsed.name),
        email: parsed.email.toLowerCase(),
        subject: sanitizeText(parsed.subject),
        message: sanitizeText(parsed.message),
        ipAddress: ip,
        userAgent: request.headers.get("user-agent")?.slice(0, 250) ?? null,
      },
      select: {
        id: true,
        createdAt: true,
      },
    });

    logger.info("Contact message received", { id: created.id });
    return apiSuccess(created, 201);
  } catch (error) {
    return handleApiError(error, "POST /api/contact");
  }
}
