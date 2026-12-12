import * as React from "react";
import { cn } from "@/lib/utils";

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg" | "xl" | "full";
}

const sizeMap = {
  sm: "max-w-3xl",
  md: "max-w-5xl",
  lg: "max-w-6xl",
  xl: "max-w-7xl",
  full: "max-w-full",
};

export function Container({
  className,
  size = "xl",
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", sizeMap[size], className)}
      {...props}
    />
  );
}

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  containerSize?: ContainerProps["size"];
  spacing?: "sm" | "md" | "lg";
}

const spacingMap = {
  sm: "py-12 sm:py-16",
  md: "py-14 sm:py-20 lg:py-24",
  lg: "py-18 sm:py-24 lg:py-32",
};

export function Section({
  className,
  containerSize = "xl",
  spacing = "md",
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn("relative scroll-mt-24", spacingMap[spacing], className)}
      {...props}
    >
      <Container size={containerSize}>{children}</Container>
    </section>
  );
}
