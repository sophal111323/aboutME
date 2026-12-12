"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Layers } from "lucide-react";
import { Badge, GlassCard, Section, SectionHeader } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { SkillData } from "@/types/portfolio";

export interface SkillsSectionProps {
  skills: SkillData[];
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  const categories = React.useMemo(() => {
    const unique = Array.from(new Set(skills.map((s) => s.category)));
    return ["All", ...unique];
  }, [skills]);

  const [activeCategory, setActiveCategory] = React.useState<string>("All");

  const filtered = React.useMemo(() => {
    if (activeCategory === "All") return skills;
    return skills.filter((s) => s.category === activeCategory);
  }, [skills, activeCategory]);

  return (
    <Section id="skills" spacing="md">
      <SectionHeader
        eyebrow="ជំនាញ & បច្ចេកវិទ្យា"
        title="បច្ចេកវិទ្យា &"
        highlight="ជំនាញស្នូល"
        description="បច្ចេកវិទ្យាស្តង់ដារ Production គ្របដណ្តប់លើ Frontend Architecture, Full-Stack APIs, Relational Databases និង Linux Infrastructure។"
      />

      {/* Category Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter skills by category"
        className="mb-8 flex flex-wrap items-center gap-2"
      >
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer border",
                isActive
                  ? "bg-gradient-to-r from-[#7C3AED] to-[#9333EA] text-[#F8FAFC] border-transparent shadow-[0_4px_20px_rgba(124,58,237,0.3)]"
                  : "bg-[#100B19]/60 text-[#A1A1AA] border-[#C4B5FD]/15 hover:text-[#F8FAFC] hover:border-[#C4B5FD]/35"
              )}
            >
              {cat === "All" ? "ទាំងអស់" : cat}
            </button>
          );
        })}
      </div>

      {/* Skills Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((skill) => (
            <motion.div
              key={skill.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
            >
              <GlassCard interactive padding="md" className="h-full">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#7C3AED]/15 border border-[#C4B5FD]/15 text-[#C4B5FD]">
                      <Layers className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="font-display text-sm sm:text-base font-semibold text-[#F8FAFC]">
                        {skill.name}
                      </h3>
                      <p className="text-[11px] font-mono text-[#A1A1AA]">
                        {skill.category}
                      </p>
                    </div>
                  </div>
                  <Badge variant={skill.featured ? "purple" : "outline"}>
                    {skill.proficiency}%
                  </Badge>
                </div>

                {/* Proficiency Bar */}
                <div className="mt-4 h-1.5 w-full rounded-full bg-[#08060D]/80 overflow-hidden border border-[#C4B5FD]/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${Math.min(100, Math.max(0, skill.proficiency))}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-[#7C3AED] via-[#9333EA] to-[#C4B5FD]"
                  />
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
}
