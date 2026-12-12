import * as React from "react";
import { cn } from "@/lib/utils";

const baseFieldStyles =
  "w-full rounded-xl bg-[#08060D]/70 border border-[#C4B5FD]/15 px-4 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#A1A1AA]/60 backdrop-blur-md transition-all duration-200 focus:outline-none focus:border-[#9333EA]/70 focus:ring-2 focus:ring-[#7C3AED]/25 disabled:opacity-50 disabled:cursor-not-allowed";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, hasError, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          baseFieldStyles,
          hasError && "border-red-500/60 focus:border-red-400 focus:ring-red-500/20",
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, hasError, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          baseFieldStyles,
          "min-h-[120px] resize-y",
          hasError && "border-red-500/60 focus:border-red-400 focus:ring-red-500/20",
          className
        )}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";

export interface FormFieldProps {
  label: string;
  htmlFor?: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function FormField({
  label,
  htmlFor,
  error,
  hint,
  required,
  children,
  className,
}: FormFieldProps) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <label
        htmlFor={htmlFor}
        className="block text-xs font-medium tracking-wide text-[#DDD6FE]/90"
      >
        {label}
        {required && <span className="ml-1 text-[#C4B5FD]">*</span>}
      </label>
      {children}
      {error ? (
        <p className="text-xs text-red-400">{error}</p>
      ) : hint ? (
        <p className="text-xs text-[#A1A1AA]">{hint}</p>
      ) : null}
    </div>
  );
}
