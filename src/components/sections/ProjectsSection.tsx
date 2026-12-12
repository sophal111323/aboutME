"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  FolderKanban,
  Github,
  Globe,
  X,
} from "lucide-react";
import { Badge, Button, GlassCard, Section, SectionHeader } from "@/components/ui";
import type { ProjectData } from "@/types/portfolio";

export interface ProjectsSectionProps {
  projects: ProjectData[];
}

function formatDomain(url?: string | null): string | null {
  if (!url) return null;
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = React.useState<ProjectData | null>(
    null
  );

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <Section id="projects" spacing="md">
      <SectionHeader
        eyebrow="គម្រោងសំខាន់ៗ"
        title="ស្នាដៃ"
        highlight="វិស្វកម្មជ្រើសរើស"
        description="ប្រព័ន្ធ Full-Stack, Payment Gateway, Reseller API និងវេបសាយហាងហ្គេមអនឡាញដែលកំពុងដំណើរការពិតប្រាកដ។"
      />

      {/* Responsive 3x2 Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, idx) => {
          const domain = formatDomain(project.liveUrl);

          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.45,
                delay: (idx % 3) * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <GlassCard
                interactive
                padding="none"
                className="group h-full flex flex-col"
              >
                {/* Project Logo Showcase Header */}
                <div className="relative h-52 w-full overflow-hidden border-b border-[#C4B5FD]/10 bg-gradient-to-br from-[#1A102E] via-[#100B19] to-[#08060D] flex flex-col items-center justify-center p-6">
                  <div className="absolute inset-0 bg-grid-subtle opacity-45" />
                  <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-[#7C3AED]/25 blur-3xl transition-opacity duration-300 group-hover:opacity-95" />
                  <div className="absolute -left-8 -bottom-8 h-32 w-32 rounded-full bg-[#DB2777]/15 blur-3xl" />

                  <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5 z-10">
                    <Badge variant="purple">{project.category}</Badge>
                    {project.featured && <Badge variant="pastel">ពិសេស</Badge>}
                  </div>

                  {/* Centered Logo Pedestal */}
                  <div className="relative z-10 flex flex-col items-center gap-3 mt-4">
                    <div className="relative h-20 w-20 sm:h-24 sm:w-24 rounded-2xl border border-[#C4B5FD]/25 bg-[#08060D]/80 p-2.5 backdrop-blur-xl shadow-[0_12px_32px_rgba(0,0,0,0.55),0_0_24px_rgba(124,58,237,0.22)] transition-transform duration-300 group-hover:scale-105">
                      {project.coverImageUrl ? (
                        <div className="relative h-full w-full overflow-hidden rounded-xl">
                          <Image
                            src={project.coverImageUrl}
                            alt={`${project.title} logo`}
                            fill
                            sizes="96px"
                            className="object-contain"
                          />
                        </div>
                      ) : (
                        <div className="h-full w-full flex items-center justify-center text-[#DDD6FE]">
                          <FolderKanban className="h-8 w-8" />
                        </div>
                      )}
                    </div>

                    {domain && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C4B5FD]/15 bg-[#08060D]/70 px-3 py-0.5 text-[11px] font-mono text-[#C4B5FD]">
                        <Globe className="h-3 w-3" />
                        {domain}
                      </span>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#F8FAFC] group-hover:text-[#DDD6FE] transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                      {project.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <Badge
                          key={tech}
                          variant="default"
                          className="font-mono text-[11px]"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-6 pt-4 border-t border-[#C4B5FD]/10 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#DDD6FE] hover:text-[#F8FAFC] transition-colors cursor-pointer"
                    >
                      <Code2 className="h-4 w-4 text-[#C4B5FD]" />
                      មើលព័ត៌មានលម្អិត
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub repository`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#C4B5FD]/15 bg-[#08060D]/60 text-[#DDD6FE] hover:border-[#C4B5FD]/40 hover:bg-[#7C3AED]/20 transition-all"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} live website`}
                          className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#C4B5FD]/20 bg-[#7C3AED]/20 px-3 text-xs font-medium text-[#DDD6FE] hover:bg-[#7C3AED]/35 transition-all"
                        >
                          Live
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>

      {/* Project Quick-View Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[88vh] overflow-y-auto glass-surface-elevated rounded-2xl p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  {selectedProject.coverImageUrl && (
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-[#C4B5FD]/25 bg-[#08060D]/80 p-2">
                      <Image
                        src={selectedProject.coverImageUrl}
                        alt={`${selectedProject.title} logo`}
                        fill
                        sizes="56px"
                        className="object-contain p-1.5"
                      />
                    </div>
                  )}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <Badge variant="purple">{selectedProject.category}</Badge>
                      {selectedProject.featured && (
                        <Badge variant="pastel">ពិសេស</Badge>
                      )}
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#F8FAFC]">
                      {selectedProject.title}
                    </h3>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Close modal"
                  onClick={() => setSelectedProject(null)}
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#DDD6FE]/90">
                {selectedProject.summary}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                {selectedProject.description}
              </p>

              <div className="mt-6">
                <p className="text-xs font-mono tracking-wider text-[#C4B5FD] mb-2.5">
                  បច្ចេកវិទ្យាប្រើប្រាស់
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <Badge key={tech} variant="default" className="font-mono">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-[#C4B5FD]/15 flex flex-wrap items-center justify-end gap-3">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#C4B5FD]/20 bg-[#100B19]/75 px-4 py-2.5 text-sm font-medium text-[#DDD6FE] hover:border-[#C4B5FD]/40 transition-colors"
                  >
                    <Github className="h-4 w-4" />
                    កូដប្រភព (GitHub)
                  </a>
                )}
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#9333EA] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] hover:brightness-110 transition-all"
                  >
                    មើលវេបសាយផ្ទាល់
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
