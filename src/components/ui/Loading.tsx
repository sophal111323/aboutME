import * as React from "react";
import { cn } from "@/lib/utils";

export function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-xl skeleton-shimmer border border-[#C4B5FD]/10",
        className
      )}
      {...props}
    />
  );
}

export function Spinner({
  size = "md",
  className,
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizes = {
    sm: "h-4 w-4 border-2",
    md: "h-7 w-7 border-2",
    lg: "h-10 w-10 border-[3px]",
  };

  return (
    <span
      role="status"
      aria-label="Loading"
      className={cn(
        "inline-block rounded-full border-[#C4B5FD]/25 border-t-[#9333EA] animate-spin",
        sizes[size],
        className
      )}
    />
  );
}

export function CardSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "glass-surface rounded-2xl p-6 space-y-4",
        className
      )}
    >
      <Skeleton className="h-44 w-full rounded-xl" />
      <div className="space-y-2.5">
        <Skeleton className="h-5 w-2/3" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-4/5" />
      </div>
      <div className="flex gap-2 pt-2">
        <Skeleton className="h-6 w-16 rounded-full" />
        <Skeleton className="h-6 w-20 rounded-full" />
        <Skeleton className="h-6 w-14 rounded-full" />
      </div>
    </div>
  );
}

export function PageLoader({ label = "Loading experience..." }: { label?: string }) {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
      <div className="relative flex items-center justify-center">
        <div className="absolute h-16 w-16 rounded-full bg-[#7C3AED]/20 blur-xl animate-pulse" />
        <Spinner size="lg" />
      </div>
      <p className="text-xs font-mono tracking-wider uppercase text-[#A1A1AA]">
        {label}
      </p>
    </div>
  );
}
