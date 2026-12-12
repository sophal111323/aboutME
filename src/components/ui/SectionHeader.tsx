"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Badge } from "./Badge";

export interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

const ULTRA_SMOOTH_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.9, ease: ULTRA_SMOOTH_EASE }
      }
      className={cn(
        "mb-12 sm:mb-14 max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <Badge variant="purple" className="mb-4 font-mono uppercase text-[11px]">
          {eyebrow}
        </Badge>
      )}
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight leading-[1.15] text-[#F8FAFC]">
        {title}{" "}
        {highlight && (
          <span className="bg-gradient-to-r from-[#7C3AED] via-[#9333EA] to-[#DB2777] bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#A1A1AA]">
          {description}
        </p>
      )}
    </motion.div>
  );
}
