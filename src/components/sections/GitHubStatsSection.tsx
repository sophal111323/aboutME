"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, GitBranch, Github, Star, Users } from "lucide-react";
import { Badge, GlassCard, Section, SectionHeader } from "@/components/ui";
import type { GitHubStatsData } from "@/types/portfolio";

export interface GitHubStatsSectionProps {
  stats: GitHubStatsData;
}

export function GitHubStatsSection({ stats }: GitHubStatsSectionProps) {
  const metrics = [
    { label: "Public Repositories", value: stats.publicRepos, icon: GitBranch },
    { label: "ផ្កាយសរុប (Stars)", value: stats.totalStars, icon: Star },
    { label: "អ្នកតាមដាន (Followers)", value: stats.followers, icon: Users },
    {
      label: "ការរួមចំណែកប្រចាំឆ្នាំ",
      value: `${stats.contributionsEstimate.toLocaleString()}+`,
      icon: Github,
    },
  ];

  return (
    <Section id="github" spacing="md">
      <SectionHeader
        eyebrow="Open Source & សកម្មភាព"
        title="ស្ថិតិ"
        highlight="GitHub"
        description="ការអភិវឌ្ឍជាប្រចាំ ការរួមចំណែក Open-Source និងភាសាកូដសំខាន់ៗដែលប្រើប្រាស់ក្នុង Repositories ថ្មីៗ។"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Metric Bento Cards */}
        <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-4">
          {metrics.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <GlassCard interactive padding="sm" className="sm:p-6 h-full">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-[#7C3AED]/15 border border-[#C4B5FD]/15 text-[#C4B5FD] shrink-0">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-mono text-[#A1A1AA] truncate">
                      @{stats.username}
                    </span>
                  </div>
                  <p className="mt-5 font-display text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-[#A1A1AA]">
                    {item.label}
                  </p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        {/* Language Breakdown Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="lg:col-span-5"
        >
          <GlassCard interactive glow className="h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                  ភាសាកូដពេញនិយម
                </h3>
                <Badge variant="purple" className="font-mono">
                  Live Snapshot
                </Badge>
              </div>

              {/* Stacked Distribution Bar */}
              <div className="h-3 w-full rounded-full overflow-hidden flex bg-[#08060D]/80 border border-[#C4B5FD]/10">
                {stats.topLanguages.map((lang) => (
                  <div
                    key={lang.name}
                    style={{
                      width: `${lang.percentage}%`,
                      backgroundColor: lang.color,
                    }}
                    title={`${lang.name}: ${lang.percentage}%`}
                    className="h-full transition-all duration-500"
                  />
                ))}
              </div>

              <ul className="mt-5 space-y-3">
                {stats.topLanguages.map((lang) => (
                  <li
                    key={lang.name}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="flex items-center gap-2.5 text-[#F8FAFC]">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: lang.color }}
                      />
                      {lang.name}
                    </span>
                    <span className="font-mono text-xs text-[#C4B5FD]">
                      {lang.percentage}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-[#C4B5FD]/10">
              <a
                href={stats.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#DDD6FE] hover:text-[#F8FAFC] transition-colors"
              >
                <Github className="h-4 w-4 text-[#C4B5FD]" />
                មើលគណនី GitHub ពេញលេញ
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </Section>
  );
}
