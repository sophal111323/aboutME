import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { loginSchema } from "@/validations";
import { apiError } from "@/lib/api-response";
import { logger } from "@/lib/logger";

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  },
  cookies: {
    sessionToken: {
      options: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: process.env.NODE_ENV === "production",
      },
    },
  },
  pages: {
    signIn: "/admin/login",
  },
  providers: [
    Credentials({
      name: "Admin Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;

        try {
          const admin = await prisma.admin.findUnique({
            where: { email: parsed.data.email },
          });

          if (!admin) return null;

          const validPassword = await bcrypt.compare(
            parsed.data.password,
            admin.passwordHash
          );
          if (!validPassword) return null;

          await prisma.admin.update({
            where: { id: admin.id },
            data: { lastLoginAt: new Date() },
          });

          return {
            id: admin.id,
            email: admin.email,
            name: admin.name,
            role: admin.role,
          };
        } catch (error) {
          logger.error("Auth authorize error", {
            error: error instanceof Error ? error.message : "Unknown",
          });
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as { role?: string }).role ?? "ADMIN";
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = String(token.id ?? "");
        (session.user as { role?: string }).role = String(token.role ?? "ADMIN");
      }
      return session;
    },
  },
  trustHost: true,
});

export async function requireAdmin() {
  const session = await auth();
  if (!session?.user?.id) {
    return {
      authorized: false as const,
      response: apiError("UNAUTHORIZED", "Authentication required.", 401),
    };
  }

  const role = (session.user as { role?: string }).role;
  if (role !== "SUPER_ADMIN" && role !== "ADMIN") {
    return {
      authorized: false as const,
      response: apiError("FORBIDDEN", "Insufficient permissions.", 403),
    };
  }

  return {
    authorized: true as const,
    admin: {
      id: session.user.id,
      email: session.user.email ?? "",
      name: session.user.name ?? "Admin",
      role,
    },
  };
}

export async function getPrimaryProfileId(adminId?: string): Promise<string> {
  const existing = await prisma.profile.findFirst({
    select: { id: true },
  });
  if (existing) return existing.id;

  const created = await prisma.profile.create({
    data: {
      adminId: adminId ?? null,
      fullName: "Sokphal.site",
      headline: "Full-Stack Software Architect & UI/UX Engineer",
      subheadline: "Building resilient full-stack web applications.",
      bio: "Full-Stack Software Architect & UI/UX Engineer.",
      shortBio: "Full-Stack Software Architect & UI/UX Engineer.",
      location: "Phnom Penh, Cambodia",
      email: "kanhatepi2011@gmail.com",
    },
    select: { id: true },
  });

  return created.id;
}
