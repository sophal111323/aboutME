import * as React from "react";
import { cn } from "@/lib/utils";

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "subtle";
  interactive?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
  glow?: boolean;
}

const paddingMap = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  (
    {
      className,
      variant = "default",
      interactive = false,
      padding = "md",
      glow = false,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative rounded-2xl overflow-hidden",
          variant === "default" && "glass-surface",
          variant === "elevated" && "glass-surface-elevated",
          variant === "subtle" &&
            "bg-[#100B19]/40 backdrop-blur-md border border-[#C4B5FD]/10",
          interactive && "glass-interactive hover:-translate-y-0.5",
          paddingMap[padding],
          className
        )}
        {...props}
      >
        {glow && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-40 w-3/4 rounded-full bg-[#7C3AED]/15 blur-3xl"
          />
        )}
        <div className="relative z-10">{children}</div>
      </div>
    );
  }
);

GlassCard.displayName = "GlassCard";
