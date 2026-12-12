"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { Badge, ButtonLink, Container } from "@/components/ui";
import { HeroPortraitShowcase } from "@/components/sections/HeroPortraitShowcase";
import type { ProfileData, SocialLinkData } from "@/types/portfolio";

export interface HeroSectionProps {
  profile: ProfileData;
  socials: SocialLinkData[];
  projectCount: number;
}

const ULTRA_SMOOTH_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function splitHeadline(headline: string): { lead: string; highlight: string } {
  const ampIndex = headline.indexOf("&");
  if (ampIndex > 0) {
    return {
      lead: headline.slice(0, ampIndex).trim(),
      highlight: headline.slice(ampIndex).trim(),
    };
  }
  const words = headline.trim().split(/\s+/);
  if (words.length <= 2) {
    return { lead: "", highlight: headline };
  }
  const cut = Math.ceil(words.length / 2);
  return {
    lead: words.slice(0, cut).join(" "),
    highlight: words.slice(cut).join(" "),
  };
}

export function HeroSection({
  profile,
  socials,
  projectCount,
}: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const { lead, highlight } = React.useMemo(
    () => splitHeadline(profile.headline),
    [profile.headline]
  );

  const reveal = (delay: number, duration: number) =>
    prefersReducedMotion
      ? {
          initial: { opacity: 1, y: 0 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0 },
        }
      : {
          initial: { opacity: 0, y: 34 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration,
            delay,
            ease: ULTRA_SMOOTH_EASE,
          },
        };

  return (
    <section
      id="hero"
      className="relative pt-24 pb-12 sm:pt-32 sm:pb-20 lg:pt-38 lg:pb-24 overflow-hidden"
    >
      <Container size="xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            {/* Step 1: Badge & Location (0.05s) */}
            <motion.div
              {...reveal(0.05, 0.85)}
              className="flex flex-wrap items-center gap-3"
            >
              <Badge variant="success" dot>
                {profile.availabilityStatus}
              </Badge>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A1A1AA]">
                <MapPin className="h-3.5 w-3.5 text-[#C4B5FD]" />
                {profile.location}
              </span>
            </motion.div>

            <div className="space-y-4">
              {/* Step 2: Intro Identity Pill (0.18s) */}
              <motion.div
                {...reveal(0.18, 0.9)}
                className="inline-flex items-center gap-3 rounded-full border border-[#C4B5FD]/15 bg-[#100B19]/65 backdrop-blur-md pl-1.5 pr-4 py-1.5 shadow-[0_6px_24px_rgba(0,0,0,0.35)]"
              >
                <span className="relative h-9 w-9 overflow-hidden rounded-full ring-2 ring-[#7C3AED]/60 shrink-0">
                  <Image
                    src={profile.avatarUrl || "/images/sophal.png"}
                    alt={profile.fullName}
                    fill
                    sizes="36px"
                    priority
                    className="object-cover object-top"
                  />
                </span>
                <p className="text-xs sm:text-sm font-mono tracking-[0.08em] text-[#DDD6FE]">
                  សួស្តី! ខ្ញុំឈ្មោះ {profile.fullName.split(".")[0]}
                </p>
              </motion.div>

              {/* Step 3: Main Headline with Purple-to-Pink Gradient Highlight (0.32s) */}
              <motion.h1
                {...reveal(0.32, 1.0)}
                className="font-display text-[2rem] sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.14] text-[#F8FAFC] break-words"
              >
                {lead && <span className="text-[#F8FAFC]">{lead} </span>}
                <span className="bg-gradient-to-r from-[#7C3AED] via-[#9333EA] to-[#DB2777] bg-clip-text text-transparent">
                  {highlight}
                </span>
              </motion.h1>

              {/* Step 4: Subtitle (0.46s) */}
              <motion.p
                {...reveal(0.46, 0.95)}
                className="max-w-xl text-base sm:text-lg leading-relaxed text-[#A1A1AA]"
              >
                {profile.subheadline}
              </motion.p>
            </div>

            {/* Step 5: CTAs & Quick Metrics Strip (0.6s) */}
            <motion.div {...reveal(0.6, 1.05)} className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <ButtonLink
                  href="#projects"
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  មើលគម្រោង
                  <ArrowRight className="h-4 w-4" />
                </ButtonLink>
                <ButtonLink
                  href="#contact"
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  ចាប់ផ្តើមពិភាក្សា
                </ButtonLink>
                {profile.resumeUrl && (
                  <ButtonLink
                    href={profile.resumeUrl}
                    variant="ghost"
                    size="lg"
                    className="w-full sm:w-auto text-[#DDD6FE]"
                  >
                    <Download className="h-4 w-4" />
                    ប្រវត្តិរូប (Resume)
                  </ButtonLink>
                )}
              </div>

              <div className="pt-5 border-t border-[#C4B5FD]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="grid grid-cols-3 gap-3 sm:flex sm:items-center sm:gap-8">
                  <div>
                    <p className="font-display text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                      {profile.yearsOfExperience}+
                    </p>
                    <p className="text-[11px] sm:text-xs text-[#A1A1AA]">ឆ្នាំបទពិសោធន៍</p>
                  </div>
                  <div className="hidden sm:block h-8 w-px bg-[#C4B5FD]/15" />
                  <div>
                    <p className="font-display text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                      {projectCount}+
                    </p>
                    <p className="text-[11px] sm:text-xs text-[#A1A1AA]">គម្រោងបានបញ្ចប់</p>
                  </div>
                  <div className="hidden sm:block h-8 w-px bg-[#C4B5FD]/15" />
                  <div>
                    <p className="font-display text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                      99.9%
                    </p>
                    <p className="text-[11px] sm:text-xs text-[#A1A1AA]">ផ្តោតលើ Production</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {socials.slice(0, 3).map((social) => {
                    const key = social.platform.toLowerCase();
                    return (
                      <a
                        key={social.id}
                        href={social.url}
                        target={
                          social.url.startsWith("http") ? "_blank" : undefined
                        }
                        rel={
                          social.url.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        aria-label={social.label}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#C4B5FD]/15 bg-[#100B19]/60 text-[#DDD6FE] hover:border-[#C4B5FD]/40 hover:bg-[#7C3AED]/20 hover:-translate-y-0.5 transition-all"
                      >
                        {key.includes("telegram") ? (
                          <Send className="h-4 w-4" />
                        ) : key.includes("github") ? (
                          <Github className="h-4 w-4" />
                        ) : key.includes("linkedin") ? (
                          <Linkedin className="h-4 w-4" />
                        ) : (
                          <Mail className="h-4 w-4" />
                        )}
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Premium Dark Portrait Showcase Column */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 34, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 1.0, delay: 0.24, ease: ULTRA_SMOOTH_EASE }
            }
            className="lg:col-span-5"
          >
            <HeroPortraitShowcase
              avatarUrl={profile.avatarUrl || "/images/sophal.png"}
              fullName={profile.fullName}
              yearsOfExperience={profile.yearsOfExperience}
            />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
