"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, ExternalLink, MapPin } from "lucide-react";
import { Badge, GlassCard, Section, SectionHeader } from "@/components/ui";
import type { ExperienceData } from "@/types/portfolio";

export interface ExperienceSectionProps {
  experiences: ExperienceData[];
}

function formatMonthYear(dateStr?: string | null): string {
  if (!dateStr) return "បច្ចុប្បន្ន";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

export function ExperienceSection({ experiences }: ExperienceSectionProps) {
  return (
    <Section id="experience" spacing="md">
      <SectionHeader
        eyebrow="បទពិសោធន៍ការងារ"
        title="ដំណើរ"
        highlight="បទពិសោធន៍ការងារ"
        description="អភិវឌ្ឍប្រព័ន្ធសូហ្វវែរដែលអាចពង្រីកបាន ដឹកនាំការសម្រេចចិត្តស្ថាបត្យកម្ម និងបង្កើតផលិតផលឌីជីថលគុណភាពខ្ពស់។"
      />

      <div className="relative pl-6 sm:pl-10 space-y-6 before:absolute before:left-[9px] sm:before:left-[15px] before:top-3 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-[#7C3AED] before:via-[#C4B5FD]/35 before:to-transparent">
        {experiences.map((exp, idx) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.5,
              delay: idx * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative"
          >
            {/* Timeline Node */}
            <span
              aria-hidden="true"
              className="absolute -left-[22px] sm:-left-[34px] top-7 flex h-4 w-4 items-center justify-center rounded-full bg-[#08060D] border-2 border-[#9333EA] shadow-[0_0_16px_rgba(147,51,234,0.65)]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#DDD6FE]" />
            </span>

            <GlassCard interactive className="w-full">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#F8FAFC]">
                      {exp.role}
                    </h3>
                    {exp.isCurrent && (
                      <Badge variant="success" dot>
                        បច្ចុប្បន្ន
                      </Badge>
                    )}
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#C4B5FD]">
                    {exp.companyUrl ? (
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium hover:text-[#DDD6FE] transition-colors"
                      >
                        <Briefcase className="h-3.5 w-3.5" />
                        {exp.company}
                        <ExternalLink className="h-3 w-3 opacity-70" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-medium">
                        <Briefcase className="h-3.5 w-3.5" />
                        {exp.company}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 text-xs text-[#A1A1AA]">
                      <MapPin className="h-3.5 w-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 rounded-xl border border-[#C4B5FD]/15 bg-[#08060D]/60 px-3 py-1.5 text-xs font-mono text-[#DDD6FE] shrink-0 self-start">
                  <Calendar className="h-3.5 w-3.5 text-[#C4B5FD]" />
                  {formatMonthYear(exp.startDate)} —{" "}
                  {exp.isCurrent ? "បច្ចុប្បន្ន" : formatMonthYear(exp.endDate)}
                </div>
              </div>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
                {exp.description}
              </p>

              {exp.highlights.length > 0 && (
                <ul className="mt-4 space-y-2 text-sm text-[#F8FAFC]/85">
                  {exp.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#C4B5FD] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {exp.techStack.length > 0 && (
                <div className="mt-5 pt-4 border-t border-[#C4B5FD]/10 flex flex-wrap gap-2">
                  {exp.techStack.map((tech) => (
                    <Badge key={tech} variant="default" className="font-mono text-[11px]">
                      {tech}
                    </Badge>
                  ))}
                </div>
              )}
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
