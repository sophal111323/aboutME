"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container, ButtonLink } from "@/components/ui";

export interface NavItem {
  label: string;
  href: string;
}

const DEFAULT_NAV_ITEMS: NavItem[] = [
  { label: "អំពីខ្ញុំ", href: "#about" },
  { label: "ជំនាញ", href: "#skills" },
  { label: "បទពិសោធន៍", href: "#experience" },
  { label: "គម្រោង", href: "#projects" },
  { label: "សេវាកម្ម", href: "#services" },
  { label: "ទំនាក់ទំនង", href: "#contact" },
];

export interface NavbarProps {
  brandName?: string;
  avatarUrl?: string | null;
  items?: NavItem[];
}

export function Navbar({
  brandName = "Sokphal.site",
  avatarUrl = "/images/sophal.png",
  items = DEFAULT_NAV_ITEMS,
}: NavbarProps) {
  const [brandBase, brandTld] = brandName.includes(".")
    ? [brandName.split(".")[0], `.${brandName.split(".").slice(1).join(".")}`]
    : [brandName, ".site"];
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-40 transition-all duration-300">
      <Container size="xl" className="pt-3 sm:pt-4">
        <nav
          aria-label="Primary navigation"
          className={cn(
            "flex items-center justify-between rounded-2xl px-3.5 sm:px-6 h-14 sm:h-16 transition-all duration-300",
            scrolled
              ? "glass-surface-elevated"
              : "bg-[#100B19]/45 backdrop-blur-md border border-[#C4B5FD]/10"
          )}
        >
          {/* Brand */}
          <Link
            href="/"
            className="group inline-flex items-center gap-2.5 focus-visible:outline-none"
          >
            <span className="relative flex h-9 w-9 overflow-hidden rounded-full ring-2 ring-[#C4B5FD]/35 bg-[#100B19] shadow-[0_4px_18px_rgba(124,58,237,0.38)] transition-all duration-200 group-hover:scale-105 group-hover:ring-[#DDD6FE]/60">
              <Image
                src={avatarUrl || "/images/sophal.png"}
                alt={`${brandName} logo`}
                fill
                sizes="36px"
                priority
                className="object-cover object-top"
              />
            </span>
            <span className="font-display text-base font-bold tracking-tight text-[#F8FAFC]">
              {brandBase}
              <span className="text-[#C4B5FD]">{brandTld}</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-1">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-lg px-3.5 py-2 text-sm font-medium text-[#A1A1AA] transition-colors duration-200 hover:text-[#F8FAFC] hover:bg-[#C4B5FD]/10"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <ButtonLink href="#contact" variant="primary" size="sm">
              ពិភាក្សាការងារ
              <ArrowUpRight className="h-3.5 w-3.5" />
            </ButtonLink>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#C4B5FD]/15 bg-[#100B19]/60 text-[#DDD6FE] hover:bg-[#7C3AED]/20 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </Container>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="md:hidden px-4 sm:px-6 pt-2"
          >
            <div className="glass-surface-elevated rounded-2xl p-4 space-y-1">
              {items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-4 py-3 text-sm font-medium text-[#DDD6FE] hover:bg-[#7C3AED]/20 hover:text-[#F8FAFC] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-3 border-t border-[#C4B5FD]/10">
                <ButtonLink
                  href="#contact"
                  variant="primary"
                  size="md"
                  onClick={() => setMobileOpen(false)}
                  className="w-full"
                >
                  ពិភាក្សាការងារ
                  <ArrowUpRight className="h-4 w-4" />
                </ButtonLink>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
