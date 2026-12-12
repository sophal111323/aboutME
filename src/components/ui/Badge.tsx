import * as React from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant =
  | "default"
  | "purple"
  | "pastel"
  | "success"
  | "warning"
  | "danger"
  | "outline";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  dot?: boolean;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: "bg-[#100B19]/80 text-[#DDD6FE] border-[#C4B5FD]/20",
  purple: "bg-[#7C3AED]/20 text-[#DDD6FE] border-[#7C3AED]/40",
  pastel: "bg-[#DDD6FE]/15 text-[#DDD6FE] border-[#DDD6FE]/25",
  success: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  warning: "bg-amber-500/15 text-amber-200 border-amber-500/30",
  danger: "bg-red-500/15 text-red-300 border-red-500/30",
  outline: "bg-transparent text-[#A1A1AA] border-[#C4B5FD]/20",
};

export function Badge({
  className,
  variant = "default",
  dot = false,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide backdrop-blur-sm",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {dot && (
        <span className="relative flex h-2 w-2">
          <span
            className={cn(
              "animate-ping absolute inline-flex h-full w-full rounded-full opacity-75",
              variant === "success" ? "bg-emerald-400" : "bg-[#C4B5FD]"
            )}
          />
          <span
            className={cn(
              "relative inline-flex rounded-full h-2 w-2",
              variant === "success" ? "bg-emerald-400" : "bg-[#C4B5FD]"
            )}
          />
        </span>
      )}
      {children}
    </span>
  );
}
