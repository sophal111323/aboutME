"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Check, Copy, Mail, MapPin, Send, Clock } from "lucide-react";
import {
  Button,
  FormField,
  GlassCard,
  Input,
  Section,
  SectionHeader,
  Textarea,
} from "@/components/ui";
import type { ProfileData, SocialLinkData } from "@/types/portfolio";

const contactSchema = z.object({
  name: z.string().trim().min(2, "សូមបញ្ចូលឈ្មោះយ៉ាងតិច 2 តួអក្សរ").max(100),
  email: z.string().trim().email("សូមបញ្ចូលអាសយដ្ឋានអ៊ីមែលឱ្យបានត្រឹមត្រូវ"),
  subject: z.string().trim().min(3, "សូមបញ្ចូលប្រធានបទយ៉ាងតិច 3 តួអក្សរ").max(140),
  message: z
    .string()
    .trim()
    .min(10, "សារត្រូវមានយ៉ាងតិច 10 តួអក្សរ")
    .max(2000),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export interface ContactSectionProps {
  profile: ProfileData;
  socials: SocialLinkData[];
}

export function ContactSection({ profile, socials }: ContactSectionProps) {
  const [copied, setCopied] = React.useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });
  const [honeypot, setHoneypot] = React.useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast.success("បានចម្លងអ៊ីមែលរួចរាល់");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("មិនអាចចម្លងអ៊ីមែលបានទេ");
    }
  };

  const onSubmit = async (values: ContactFormValues) => {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: honeypot }),
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok || !payload?.success) {
        const message =
          payload?.error?.message ||
          "មិនអាចផ្ញើសារបានទេ សូមព្យាយាមម្តងទៀត។";
        toast.error(message);
        return;
      }

      toast.success("ផ្ញើសារជោគជ័យ! ខ្ញុំនឹងឆ្លើយតបទៅអ្នកវិញក្នុងពេលឆាប់ៗ។");
      reset();
    } catch {
      toast.error("មានបញ្ហាបណ្តាញក្នុងការផ្ញើសារ សូមព្យាយាមម្តងទៀត។");
    }
  };

  return (
    <Section id="contact" spacing="md">
      <SectionHeader
        eyebrow="ទំនាក់ទំនង"
        title="តោះបង្កើត"
        highlight="ស្នាដៃដ៏អស្ចារ្យជាមួយគ្នា"
        description="មានគំនិតផលិតផលថ្មី គម្រោងវេបសាយ ឬត្រូវការជំនួយផ្នែកស្ថាបត្យកម្មប្រព័ន្ធមែនទេ? ផ្ញើសារមកខ្ញុំឥឡូវនេះ។"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Direct Info Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-5 space-y-4"
        >
          <GlassCard interactive glow>
            <p className="text-xs font-mono tracking-wider text-[#C4B5FD]">
              អ៊ីមែលផ្ទាល់
            </p>
            <div className="mt-2 flex items-center justify-between gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="font-display text-sm sm:text-lg font-semibold text-[#F8FAFC] hover:text-[#DDD6FE] transition-colors break-all sm:truncate"
              >
                {profile.email}
              </a>
              <Button
                type="button"
                variant="secondary"
                size="icon"
                aria-label="Copy email address"
                onClick={handleCopyEmail}
              >
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
          </GlassCard>

          <GlassCard>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#C4B5FD] mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-[#F8FAFC]">ទីតាំង</p>
                  <p className="text-[#A1A1AA]">{profile.location}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-4 w-4 text-[#C4B5FD] mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-[#F8FAFC]">ពេលវេលាឆ្លើយតប</p>
                  <p className="text-[#A1A1AA]">ក្នុងរយៈពេល 24 ម៉ោងនៃថ្ងៃធ្វើការ</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-[#C4B5FD] mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-[#F8FAFC]">បណ្តាញសង្គម</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {socials.map((s) => (
                      <a
                        key={s.id}
                        href={s.url}
                        target={s.url.startsWith("http") ? "_blank" : undefined}
                        rel={
                          s.url.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="rounded-lg border border-[#C4B5FD]/15 bg-[#08060D]/60 px-3 py-1 text-xs text-[#DDD6FE] hover:border-[#C4B5FD]/40 hover:bg-[#7C3AED]/20 transition-colors"
                      >
                        {s.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Right Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="lg:col-span-7"
        >
          <GlassCard variant="elevated" padding="md" className="sm:p-8">
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
              {/* Hidden honeypot field for bot protection */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  label="ឈ្មោះរបស់អ្នក"
                  htmlFor="contact-name"
                  required
                  error={errors.name?.message}
                >
                  <Input
                    id="contact-name"
                    placeholder="ឈ្មោះពេញរបស់អ្នក"
                    hasError={!!errors.name}
                    {...register("name")}
                  />
                </FormField>

                <FormField
                  label="អ៊ីមែល"
                  htmlFor="contact-email"
                  required
                  error={errors.email?.message}
                >
                  <Input
                    id="contact-email"
                    type="email"
                    placeholder="name@company.com"
                    hasError={!!errors.email}
                    {...register("email")}
                  />
                </FormField>
              </div>

              <FormField
                label="ប្រធានបទ"
                htmlFor="contact-subject"
                required
                error={errors.subject?.message}
              >
                <Input
                  id="contact-subject"
                  placeholder="ពិភាក្សាអំពីគម្រោង Full-Stack Web App"
                  hasError={!!errors.subject}
                  {...register("subject")}
                />
              </FormField>

              <FormField
                label="សាររបស់អ្នក"
                htmlFor="contact-message"
                required
                error={errors.message?.message}
              >
                <Textarea
                  id="contact-message"
                  placeholder="រៀបរាប់អំពីគោលដៅ ពេលវេលា និងតម្រូវការបច្ចេកទេសរបស់អ្នក..."
                  hasError={!!errors.message}
                  {...register("message")}
                />
              </FormField>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <p className="text-xs text-[#A1A1AA]">
                  ការពារដោយ Zod Validation &amp; Rate Limiting។
                </p>
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  isLoading={isSubmitting}
                  className="w-full sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  ផ្ញើសារ
                </Button>
              </div>
            </form>
          </GlassCard>
        </motion.div>
      </div>
    </Section>
  );
}
