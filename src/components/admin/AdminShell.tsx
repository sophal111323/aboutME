"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Briefcase,
  ExternalLink,
  FolderKanban,
  GraduationCap,
  LayoutDashboard,
  Layers,
  Link2,
  LogOut,
  Mail,
  Menu,
  Settings,
  User,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AmbientBackground, Button } from "@/components/ui";

const NAV_ITEMS = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Profile", href: "/admin/profile", icon: User },
  { label: "Projects", href: "/admin/projects", icon: FolderKanban },
  { label: "Skills", href: "/admin/skills", icon: Layers },
  { label: "Experience", href: "/admin/experience", icon: Briefcase },
  { label: "Education", href: "/admin/education", icon: GraduationCap },
  { label: "Social Links", href: "/admin/social", icon: Link2 },
  { label: "Messages", href: "/admin/messages", icon: Mail },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export interface AdminShellProps {
  adminName: string;
  adminEmail: string;
  children: React.ReactNode;
}

export function AdminShell({
  adminName,
  adminEmail,
  children,
}: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [loggingOut, setLoggingOut] = React.useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/auth/logout", { method: "POST" });
      toast.success("Signed out");
      router.push("/admin/login");
      router.refresh();
    } catch {
      toast.error("Failed to sign out");
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <div className="relative min-h-screen flex">
      <AmbientBackground />

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed lg:sticky top-0 left-0 z-50 h-screen w-64 shrink-0 flex flex-col border-r border-[#C4B5FD]/15 bg-[#0C0814]/90 backdrop-blur-2xl transition-transform duration-200",
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-[#C4B5FD]/10">
          <Link href="/admin" className="inline-flex items-center gap-2.5">
            <span className="relative flex h-8 w-8 overflow-hidden rounded-full ring-2 ring-[#C4B5FD]/35 bg-[#100B19]">
              <Image
                src="/images/sophal.png"
                alt="Sokphal.site Admin"
                fill
                sizes="32px"
                className="object-cover object-top"
              />
            </span>
            <span className="font-display font-bold text-sm tracking-tight text-[#F8FAFC]">
              Admin<span className="text-[#C4B5FD]">Studio</span>
            </span>
          </Link>
          <button
            type="button"
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-[#A1A1AA] hover:text-[#F8FAFC]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all",
                  active
                    ? "bg-gradient-to-r from-[#7C3AED]/30 to-[#9333EA]/20 text-[#F8FAFC] border border-[#C4B5FD]/25 shadow-[0_4px_20px_rgba(124,58,237,0.18)]"
                    : "text-[#A1A1AA] hover:text-[#F8FAFC] hover:bg-[#C4B5FD]/8 border border-transparent"
                )}
              >
                <Icon
                  className={cn(
                    "h-4 w-4",
                    active ? "text-[#DDD6FE]" : "text-[#A1A1AA]"
                  )}
                />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#C4B5FD]/10 space-y-3">
          <div className="rounded-xl bg-[#100B19]/80 border border-[#C4B5FD]/10 px-3 py-2.5">
            <p className="text-xs font-semibold text-[#F8FAFC] truncate">
              {adminName}
            </p>
            <p className="text-[11px] text-[#A1A1AA] truncate">{adminEmail}</p>
          </div>
          <Button
            variant="danger"
            size="sm"
            isLoading={loggingOut}
            onClick={handleLogout}
            className="w-full"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between border-b border-[#C4B5FD]/10 bg-[#08060D]/75 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#C4B5FD]/15 bg-[#100B19]/70 text-[#DDD6FE]"
            >
              <Menu className="h-4 w-4" />
            </button>
            <h1 className="font-display text-sm sm:text-base font-semibold text-[#F8FAFC]">
              Portfolio Management Console
            </h1>
          </div>

          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#C4B5FD]/20 bg-[#100B19]/70 px-3.5 py-2 text-xs font-medium text-[#DDD6FE] hover:border-[#C4B5FD]/40 hover:bg-[#7C3AED]/20 transition-all"
          >
            View Live Site
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
