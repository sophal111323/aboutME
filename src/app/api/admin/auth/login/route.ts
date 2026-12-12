import { NextRequest } from "next/server";
import { AuthError } from "next-auth";
import { signIn } from "@/lib/auth";
import { loginSchema } from "@/validations";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { apiError, apiSuccess, handleApiError } from "@/lib/api-response";
import { logger } from "@/lib/logger";

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`admin-login:${ip}`, 5, 15 * 60 * 1000); // 5 per 15 mins

    if (!rate.allowed) {
      return apiError(
        "RATE_LIMITED",
        `Too many login attempts. Please retry in ${Math.ceil(rate.retryAfterSeconds / 60)} minutes.`,
        429
      );
    }

    const body = await request.json();
    const parsed = loginSchema.parse(body);

    try {
      await signIn("credentials", {
        email: parsed.email,
        password: parsed.password,
        redirect: false,
      });

      logger.info("Admin login succeeded", { email: parsed.email, ip });
      return apiSuccess({ authenticated: true });
    } catch (err) {
      if (err instanceof AuthError) {
        logger.warn("Admin login failed", { email: parsed.email, ip });
        return apiError("INVALID_CREDENTIALS", "Invalid email or password.", 401);
      }
      throw err;
    }
  } catch (error) {
    return handleApiError(error, "POST /api/admin/auth/login");
  }
}
