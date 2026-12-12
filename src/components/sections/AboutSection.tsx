"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Code2,
  Cpu,
  GraduationCap,
  MapPin,
  Sparkles,
  Terminal,
} from "lucide-react";
import { Badge, GlassCard, Section, SectionHeader } from "@/components/ui";
import type { EducationData, ProfileData } from "@/types/portfolio";

export interface AboutSectionProps {
  profile: ProfileData;
  education: EducationData[];
}

const cardMotion = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
};

export function AboutSection({ profile, education }: AboutSectionProps) {
  const primaryEdu = education[0];

  return (
    <Section id="about" spacing="md">
      <SectionHeader
        eyebrow="អំពីខ្ញុំ"
        title="វិស្វកម្មប្រព័ន្ធប្រកបដោយ"
        highlight="Architectural Clarity"
        description={profile.shortBio}
      />

      {/* Responsive Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-5">
        {/* Main Narrative Card */}
        <motion.div {...cardMotion} className="md:col-span-6 lg:col-span-7">
          <GlassCard interactive glow className="h-full">
            <div className="flex flex-col-reverse sm:flex-row sm:items-start justify-between gap-4 mb-4">
              <div>
                <div className="flex items-center gap-2 text-[#C4B5FD] mb-3">
                  <Terminal className="h-4 w-4" />
                  <span className="text-xs font-mono tracking-wider">
                    ទស្សនវិជ្ជាវិស្វកម្ម
                  </span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                  បង្កើតប្រព័ន្ធ Production ដែលរលូន និងងាយស្រួលប្រើប្រាស់។
                </h3>
              </div>
              <div className="relative h-16 w-16 sm:h-20 sm:w-20 shrink-0 overflow-hidden rounded-2xl border border-[#C4B5FD]/25 bg-[#08060D] shadow-[0_8px_28px_rgba(124,58,237,0.28)]">
                <Image
                  src={profile.avatarUrl || "/images/sophal.png"}
                  alt={profile.fullName}
                  fill
                  sizes="80px"
                  className="object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08060D]/40 via-transparent to-transparent"
                />
              </div>
            </div>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
              {profile.bio}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Badge variant="purple">System Design</Badge>
              <Badge variant="pastel">Type-Safe APIs</Badge>
              <Badge variant="default">Design Systems</Badge>
              <Badge variant="default">PostgreSQL Tuning</Badge>
            </div>
          </GlassCard>
        </motion.div>

        {/* Right Column Stacked Bento Cards */}
        <motion.div
          {...cardMotion}
          transition={{ ...cardMotion.transition, delay: 0.08 }}
          className="md:col-span-6 lg:col-span-5 grid grid-cols-2 gap-3.5 sm:gap-5"
        >
          <GlassCard interactive variant="elevated" padding="sm" className="sm:p-6 flex flex-col justify-between">
            <Sparkles className="h-5 w-5 text-[#C4B5FD]" />
            <div className="mt-6">
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-gradient-pastel">
                {profile.yearsOfExperience}+
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#A1A1AA]">
                ឆ្នាំនៃការអភិវឌ្ឍប្រព័ន្ធ Full-Stack
              </p>
            </div>
          </GlassCard>

          <GlassCard interactive padding="sm" className="sm:p-6 flex flex-col justify-between">
            <Cpu className="h-5 w-5 text-[#C4B5FD]" />
            <div className="mt-6">
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#F8FAFC]">
                100%
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#A1A1AA]">
                ស្ថាបត្យកម្ម Type-Safe ពេញលេញ
              </p>
            </div>
          </GlassCard>

          <GlassCard interactive className="col-span-2">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-mono tracking-wider text-[#C4B5FD]">
                  ទីតាំងបច្ចុប្បន្ន
                </p>
                <p className="mt-1.5 font-display text-base font-semibold text-[#F8FAFC] flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#9333EA]" />
                  {profile.location}
                </p>
                <p className="mt-1 text-xs text-[#A1A1AA]">
                  សហការការងារ Remote ជាមួយក្រុមផលិតផលទូទាំងពិភពលោក។
                </p>
              </div>
              <Badge variant="success" dot>
                ទំនេរ
              </Badge>
            </div>
          </GlassCard>
        </motion.div>

        {/* Core Focus Pillars */}
        <motion.div
          {...cardMotion}
          transition={{ ...cardMotion.transition, delay: 0.14 }}
          className="md:col-span-3 lg:col-span-5"
        >
          <GlassCard interactive className="h-full">
            <div className="flex items-center gap-2 text-[#C4B5FD] mb-3">
              <Code2 className="h-4 w-4" />
              <span className="text-xs font-mono tracking-wider">
                ជំនាញស្នូល
              </span>
            </div>
            <ul className="space-y-3 text-sm text-[#A1A1AA]">
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#9333EA] shrink-0" />
                <span>ស្ថាបត្យកម្ម Next.js App Router &amp; Server Components ស្អាត និងងាយថែទាំ</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#C4B5FD] shrink-0" />
                <span>ការរចនា PostgreSQL Database ជាមួយ Indexed Queries ល្បឿនលឿន</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#DDD6FE] shrink-0" />
                <span>UI ទំនើបងាយស្រួលប្រើ ជាមួយចលនា Framer Motion ដ៏រលូន</span>
              </li>
            </ul>
          </GlassCard>
        </motion.div>

        {/* Education Card */}
        <motion.div
          {...cardMotion}
          transition={{ ...cardMotion.transition, delay: 0.2 }}
          className="md:col-span-3 lg:col-span-7"
        >
          <GlassCard interactive className="h-full">
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2 text-[#C4B5FD]">
                <GraduationCap className="h-4 w-4" />
                <span className="text-xs font-mono tracking-wider">
                  ការអប់រំ
                </span>
              </div>
              {primaryEdu?.grade && (
                <Badge variant="pastel">{primaryEdu.grade}</Badge>
              )}
            </div>
            {primaryEdu ? (
              <div>
                <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                  {primaryEdu.degree} — {primaryEdu.fieldOfStudy}
                </h3>
                <p className="mt-1 text-sm text-[#C4B5FD]">
                  {primaryEdu.institution}
                </p>
                {primaryEdu.description && (
                  <p className="mt-3 text-sm text-[#A1A1AA] leading-relaxed">
                    {primaryEdu.description}
                  </p>
                )}
              </div>
            ) : (
              <p className="text-sm text-[#A1A1AA]">
                Continuous self-directed research in distributed systems and UI engineering.
              </p>
            )}
          </GlassCard>
        </motion.div>
      </div>
    </Section>
  );
}
