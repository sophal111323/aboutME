"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Code2, ShieldCheck, Sparkles } from "lucide-react";

export interface HeroPortraitShowcaseProps {
  avatarUrl: string;
  fullName: string;
  yearsOfExperience: number;
}

export function HeroPortraitShowcase({
  avatarUrl,
  fullName,
  yearsOfExperience,
}: HeroPortraitShowcaseProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [brandBase, brandTld] = fullName.includes(".")
    ? [fullName.split(".")[0], `.${fullName.split(".").slice(1).join(".")}`]
    : [fullName, ".site"];

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [9, -9]), {
    stiffness: 160,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-9, 9]), {
    stiffness: 160,
    damping: 22,
  });
  const glareX = useSpring(useTransform(mouseX, [-0.5, 0.5], [20, 80]), {
    stiffness: 140,
    damping: 24,
  });
  const glareY = useSpring(useTransform(mouseY, [-0.5, 0.5], [20, 80]), {
    stiffness: 140,
    damping: 24,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto flex h-[340px] sm:h-[420px] lg:h-[470px] w-full max-w-[360px] sm:max-w-[420px] items-center justify-center select-none"
      style={{ perspective: 1100 }}
    >
      {/* Deep ambient purple aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-[#7C3AED]/30 via-[#9333EA]/18 to-[#C4B5FD]/10 blur-[80px]"
      />

      {/* Subtle orbital rings echoing dark futuristic glass style */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute h-[285px] w-[285px] sm:h-[390px] sm:w-[390px] rounded-full border border-[#C4B5FD]/15"
      >
        <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#C4B5FD] shadow-[0_0_12px_#C4B5FD]" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={{ rotate: -360 }}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute h-[320px] w-[320px] sm:h-[435px] sm:w-[435px] rounded-full border border-dashed border-[#7C3AED]/20"
      />

      {/* Interactive 3D Tilting Portrait Frame */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative h-[280px] w-[240px] sm:h-[345px] sm:w-[295px] rounded-[1.75rem] sm:rounded-[2rem] p-[1.5px] bg-gradient-to-br from-[#DDD6FE]/45 via-[#7C3AED]/40 to-[#100B19]/60 shadow-[0_24px_70px_rgba(0,0,0,0.75),0_0_50px_rgba(124,58,237,0.22)]"
      >
        <div className="relative h-full w-full overflow-hidden rounded-[calc(2rem-1.5px)] bg-[#08060D]">
          {/* Portrait Image with dark studio grading */}
          <Image
            src={avatarUrl}
            alt={`${fullName} portrait`}
            fill
            priority
            sizes="(max-width: 640px) 260px, 295px"
            className="object-cover object-top scale-[1.03] brightness-[0.9] contrast-[1.08] saturate-[0.72] transition-transform duration-500"
          />

          {/* Dark purple studio tint & radial edge vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#08060D]/80 via-[#7C3AED]/20 to-[#9333EA]/15 mix-blend-multiply"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 34%, transparent 32%, rgba(8,6,13,0.58) 74%, rgba(8,6,13,0.94) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#08060D] via-[#08060D]/80 to-transparent"
          />

          {/* Dynamic pointer-tracking glass sheen */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-45"
            style={{
              background: useTransform(
                [glareX, glareY],
                ([x, y]) =>
                  `radial-gradient(circle at ${x}% ${y}%, rgba(221,214,254,0.22), transparent 55%)`
              ),
            }}
          />

          {/* Subtle inner top glass highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[calc(2rem-1.5px)] ring-1 ring-inset ring-white/10"
          />

          {/* Bottom Identity Overlay */}
          <div className="absolute inset-x-4 bottom-4 z-10 rounded-2xl border border-[#C4B5FD]/15 bg-[#100B19]/75 backdrop-blur-xl px-4 py-3 shadow-[0_8px_24px_rgba(0,0,0,0.45)]">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="font-display text-sm font-bold text-[#F8FAFC] leading-tight">
                  {brandBase}
                  <span className="text-[#C4B5FD]">{brandTld}</span>
                </p>
                <p className="text-[11px] font-mono text-[#A1A1AA] mt-0.5">
                  Software Architect
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-mono text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                ONLINE
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating Glass Accent Pill — Top Right */}
      <motion.div
        initial={{ opacity: 0, x: 14, y: -8 }}
        animate={{ opacity: 1, x: 0, y: [0, -6, 0] }}
        transition={{
          opacity: { duration: 0.5, delay: 0.25 },
          y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
        }}
        className="hidden sm:flex absolute top-8 right-2 z-20 items-center gap-2 rounded-2xl border border-[#C4B5FD]/20 bg-[#100B19]/80 backdrop-blur-xl px-3.5 py-2 shadow-[0_12px_32px_rgba(0,0,0,0.5)]"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#7C3AED]/25 text-[#DDD6FE]">
          <Code2 className="h-3.5 w-3.5" />
        </span>
        <div>
          <p className="text-[11px] font-semibold text-[#F8FAFC] leading-none">
            Full-Stack
          </p>
          <p className="text-[10px] font-mono text-[#A1A1AA] mt-0.5">
            Next.js &amp; PG
          </p>
        </div>
      </motion.div>

      {/* Floating Glass Accent Pill — Bottom Left */}
      <motion.div
        initial={{ opacity: 0, x: -14, y: 8 }}
        animate={{ opacity: 1, x: 0, y: [0, 6, 0] }}
        transition={{
          opacity: { duration: 0.5, delay: 0.35 },
          y: { duration: 5.5, repeat: Infinity, ease: "easeInOut" },
        }}
        className="hidden sm:flex absolute bottom-10 left-1 z-20 items-center gap-2 rounded-2xl border border-[#C4B5FD]/20 bg-[#100B19]/80 backdrop-blur-xl px-3.5 py-2 shadow-[0_12px_32px_rgba(0,0,0,0.5)]"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#9333EA]/25 text-[#DDD6FE]">
          <ShieldCheck className="h-3.5 w-3.5" />
        </span>
        <div>
          <p className="text-[11px] font-semibold text-[#F8FAFC] leading-none">
            {yearsOfExperience}+ ឆ្នាំ
          </p>
          <p className="text-[10px] font-mono text-[#A1A1AA] mt-0.5 flex items-center gap-1">
            <Sparkles className="h-2.5 w-2.5 text-[#C4B5FD]" />
            UI/UX Craft
          </p>
        </div>
      </motion.div>
    </div>
  );
}
