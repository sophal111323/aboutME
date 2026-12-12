"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Gauge, Layers, Shield, Sparkles } from "lucide-react";
import { Badge, GlassCard, Section, SectionHeader } from "@/components/ui";
import type { ServiceItem } from "@/types/portfolio";

export interface ServicesSectionProps {
  services: ServiceItem[];
}

function ServiceIcon({ name }: { name: string }) {
  switch (name.toLowerCase()) {
    case "sparkles":
      return <Sparkles className="h-5 w-5" />;
    case "shield":
      return <Shield className="h-5 w-5" />;
    case "gauge":
      return <Gauge className="h-5 w-5" />;
    default:
      return <Layers className="h-5 w-5" />;
  }
}

export function ServicesSection({ services }: ServicesSectionProps) {
  return (
    <Section id="services" spacing="md">
      <SectionHeader
        eyebrow="សេវាកម្ម"
        title="របៀបដែលខ្ញុំអាច"
        highlight="ជួយគម្រោងរបស់អ្នក"
        description="សហការជាមួយស្ថាបនិក និងក្រុមវិស្វករ ដើម្បីរចនាស្ថាបត្យកម្ម UI/UX និងអភិវឌ្ឍសូហ្វវែរស្តង់ដារ Production។"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {services.map((service, idx) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45, delay: (idx % 2) * 0.08 }}
          >
            <GlassCard interactive glow={idx === 0} className="h-full flex flex-col justify-between">
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C3AED]/25 to-[#9333EA]/15 border border-[#C4B5FD]/20 text-[#DDD6FE]">
                  <ServiceIcon name={service.icon} />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-[#F8FAFC]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#C4B5FD]/10 flex flex-wrap gap-2">
                {service.deliverables.map((item) => (
                  <Badge key={item} variant="default" className="text-[11px]">
                    {item}
                  </Badge>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
