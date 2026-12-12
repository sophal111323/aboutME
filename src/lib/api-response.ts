import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { Prisma } from "@prisma/client";
import { logger } from "@/lib/logger";

export interface ApiMeta {
  total?: number;
  page?: number;
  limit?: number;
}

export function apiSuccess<T>(data: T, status = 200, meta?: ApiMeta) {
  return NextResponse.json(
    {
      success: true,
      data,
      ...(meta ? { meta } : {}),
    },
    { status }
  );
}

export function apiError(
  code: string,
  message: string,
  status = 400,
  details?: unknown
) {
  return NextResponse.json(
    {
      success: false,
      error: {
        code,
        message,
        ...(details !== undefined ? { details } : {}),
      },
    },
    { status }
  );
}

export function handleApiError(error: unknown, context?: string) {
  if (error instanceof ZodError) {
    return apiError(
      "VALIDATION_ERROR",
      "Validation failed for the provided input.",
      400,
      error.errors.map((e) => ({
        field: e.path.join("."),
        message: e.message,
      }))
    );
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") {
      return apiError(
        "CONFLICT",
        "A record with this unique value already exists.",
        409
      );
    }
    if (error.code === "P2025") {
      return apiError("NOT_FOUND", "The requested resource was not found.", 404);
    }
  }

  if (error instanceof Prisma.PrismaClientInitializationError) {
    logger.error("Database initialization error", { context });
    return apiError(
      "SERVICE_UNAVAILABLE",
      "Database service is currently unavailable.",
      503
    );
  }

  logger.error("Unhandled API error", {
    context,
    error: error instanceof Error ? error.message : "Unknown error",
  });

  return apiError(
    "INTERNAL_ERROR",
    "An unexpected server error occurred.",
    500
  );
}
