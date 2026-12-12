import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import { Container } from "@/components/ui";

export interface FooterSocial {
  label: string;
  href: string;
  platform: string;
}

export interface FooterProps {
  brandName?: string;
  avatarUrl?: string | null;
  footerText?: string;
  socials?: FooterSocial[];
}

const DEFAULT_SOCIALS: FooterSocial[] = [
  { label: "Telegram (@thephal)", href: "https://t.me/thephal", platform: "telegram" },
];

function SocialIcon({ platform }: { platform: string }) {
  const key = platform.toLowerCase();
  if (key.includes("telegram")) return <Send className="h-4 w-4" />;
  if (key.includes("github")) return <Github className="h-4 w-4" />;
  if (key.includes("linkedin")) return <Linkedin className="h-4 w-4" />;
  return <Mail className="h-4 w-4" />;
}

export function Footer({
  brandName = "Sokphal.site",
  avatarUrl = "/images/sophal.png",
  footerText,
  socials = DEFAULT_SOCIALS,
}: FooterProps) {
  const year = new Date().getFullYear();
  const [brandBase, brandTld] = brandName.includes(".")
    ? [brandName.split(".")[0], `.${brandName.split(".").slice(1).join(".")}`]
    : [brandName, ".site"];

  return (
    <footer className="relative mt-20 border-t border-[#C4B5FD]/10 bg-[#08060D]/80 backdrop-blur-xl">
      <Container size="xl" className="py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2.5">
            <Link href="/" className="inline-flex items-center gap-2.5 group">
              <span className="relative flex h-8 w-8 overflow-hidden rounded-full ring-2 ring-[#C4B5FD]/30 bg-[#100B19] shadow-[0_4px_14px_rgba(124,58,237,0.3)] transition-transform duration-200 group-hover:scale-105">
                <Image
                  src={avatarUrl || "/images/sophal.png"}
                  alt={`${brandName} logo`}
                  fill
                  sizes="32px"
                  className="object-cover object-top"
                />
              </span>
              <span className="font-display text-base font-bold text-[#F8FAFC]">
                {brandBase}
                <span className="text-[#C4B5FD]">{brandTld}</span>
              </span>
            </Link>
            <p className="text-sm text-[#A1A1AA] max-w-sm">
              {footerText ||
                "រចនា និងអភិវឌ្ឍប្រព័ន្ធ Full-Stack ដ៏រឹងមាំ ជាមួយផ្ទៃប្រើប្រាស់ដ៏ប្រណីត។"}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#A1A1AA]">
            <Link href="#about" className="hover:text-[#DDD6FE] transition-colors">
              អំពីខ្ញុំ
            </Link>
            <Link href="#projects" className="hover:text-[#DDD6FE] transition-colors">
              គម្រោង
            </Link>
            <Link href="#experience" className="hover:text-[#DDD6FE] transition-colors">
              បទពិសោធន៍
            </Link>
            <Link href="#contact" className="hover:text-[#DDD6FE] transition-colors">
              ទំនាក់ទំនង
            </Link>
          </div>

          <div className="flex items-center gap-2.5">
            {socials.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  item.href.startsWith("http") ? "noopener noreferrer" : undefined
                }
                aria-label={item.label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#C4B5FD]/15 bg-[#100B19]/60 text-[#DDD6FE] hover:border-[#C4B5FD]/35 hover:bg-[#7C3AED]/20 hover:-translate-y-0.5 transition-all"
              >
                <SocialIcon platform={item.platform} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#C4B5FD]/10 flex flex-col sm:flex-row items-center justify-center gap-3 text-xs text-[#A1A1AA]">
          <p>
            &copy; {year} {brandName}. រក្សាសិទ្ធិគ្រប់យ៉ាង។
          </p>
        </div>
      </Container>
    </footer>
  );
}
