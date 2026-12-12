import * as React from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "danger";
export type ButtonSize = "sm" | "md" | "lg" | "icon";

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#08060D] disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none",
    variant === "primary" &&
      "bg-gradient-to-r from-[#7C3AED] to-[#9333EA] text-[#F8FAFC] shadow-[0_6px_24px_rgba(124,58,237,0.32)] hover:shadow-[0_8px_28px_rgba(147,51,234,0.45)] hover:brightness-110 active:scale-[0.98]",
    variant === "secondary" &&
      "bg-[#100B19]/75 text-[#DDD6FE] border border-[#C4B5FD]/20 backdrop-blur-md hover:bg-[#1A1228]/85 hover:border-[#C4B5FD]/35 active:scale-[0.98]",
    variant === "outline" &&
      "bg-transparent text-[#F8FAFC] border border-[#C4B5FD]/25 hover:bg-[#7C3AED]/15 hover:border-[#C4B5FD]/45",
    variant === "ghost" &&
      "bg-transparent text-[#A1A1AA] hover:text-[#F8FAFC] hover:bg-[#C4B5FD]/10",
    variant === "danger" &&
      "bg-red-500/15 text-red-300 border border-red-500/30 hover:bg-red-500/25 hover:border-red-400/50",
    size === "sm" && "h-9 px-3.5 text-xs",
    size === "md" && "h-11 px-5 text-sm",
    size === "lg" && "h-12 px-6 text-base",
    size === "icon" && "h-10 w-10 p-0",
    className
  );
}

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={buttonClasses({ variant, size, className })}
        {...props}
      >
        {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export interface ButtonLinkProps
  extends React.ComponentPropsWithoutRef<typeof Link> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function ButtonLink({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={buttonClasses({ variant, size, className })} {...props} />
  );
}
