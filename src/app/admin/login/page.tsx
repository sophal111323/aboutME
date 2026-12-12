"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { ArrowLeft, Lock } from "lucide-react";
import { loginSchema } from "@/validations";
import type { z } from "zod";
import {
  AmbientBackground,
  Button,
  FormField,
  GlassCard,
  Input,
} from "@/components/ui";

type LoginValues = z.infer<typeof loginSchema>;

export default function AdminLoginPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: LoginValues) => {
    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json();

      if (!res.ok || !json.success) {
        toast.error(json?.error?.message || "Invalid credentials");
        return;
      }

      toast.success("Welcome back!");
      router.push("/admin");
      router.refresh();
    } catch {
      toast.error("Unable to sign in right now.");
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4">
      <AmbientBackground />

      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="relative mx-auto h-14 w-14 overflow-hidden rounded-full ring-2 ring-[#C4B5FD]/40 bg-[#100B19] shadow-[0_8px_28px_rgba(124,58,237,0.4)]">
            <Image
              src="/images/sophal.png"
              alt="Sokphal.site"
              fill
              sizes="56px"
              priority
              className="object-cover object-top"
            />
          </div>
          <h1 className="font-display text-2xl font-bold text-[#F8FAFC]">
            Admin Studio Sign In
          </h1>
          <p className="text-sm text-[#A1A1AA]">
            Authenticate to manage portfolio content and messages.
          </p>
        </div>

        <GlassCard variant="elevated" padding="lg" glow>
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
            <FormField
              label="Admin Email"
              htmlFor="admin-email"
              required
              error={errors.email?.message}
            >
              <Input
                id="admin-email"
                type="email"
                autoComplete="email"
                placeholder="admin@example.com"
                hasError={!!errors.email}
                {...register("email")}
              />
            </FormField>

            <FormField
              label="Password"
              htmlFor="admin-password"
              required
              error={errors.password?.message}
            >
              <Input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••••••"
                hasError={!!errors.password}
                {...register("password")}
              />
            </FormField>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={isSubmitting}
              className="w-full mt-2"
            >
              <Lock className="h-4 w-4" />
              Sign In
            </Button>
          </form>
        </GlassCard>

        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-[#A1A1AA] hover:text-[#DDD6FE] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Public Portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}
