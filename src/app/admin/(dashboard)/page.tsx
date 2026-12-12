"use client";

import * as React from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  ArrowUpRight,
  Eye,
  FolderKanban,
  Layers,
  Mail,
  Briefcase,
} from "lucide-react";
import { Badge, ButtonLink, GlassCard, PageLoader } from "@/components/ui";

interface OverviewData {
  stats: {
    totalProjects: number;
    publishedProjects: number;
    totalSkills: number;
    totalExperiences: number;
    totalEducation: number;
    unreadMessages: number;
    totalMessages: number;
    totalViews: number;
  };
  recentMessages: Array<{
    id: string;
    name: string;
    email: string;
    subject: string;
    status: string;
    createdAt: string;
  }>;
  recentProjects: Array<{
    id: string;
    title: string;
    category: string;
    published: boolean;
    featured: boolean;
    views: number;
    updatedAt: string;
  }>;
}

export default function AdminOverviewPage() {
  const [data, setData] = React.useState<OverviewData | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    fetch("/api/admin/overview")
      .then((r) => r.json())
      .then((json) => {
        if (json.success) setData(json.data);
        else toast.error(json?.error?.message || "Failed to load overview");
      })
      .catch(() => toast.error("Unable to reach API"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <PageLoader label="Loading dashboard metrics..." />;

  const stats = data?.stats;
  const kpis = [
    {
      label: "Total Projects",
      value: stats?.totalProjects ?? 0,
      sub: `${stats?.publishedProjects ?? 0} published`,
      icon: FolderKanban,
      href: "/admin/projects",
    },
    {
      label: "Unread Messages",
      value: stats?.unreadMessages ?? 0,
      sub: `${stats?.totalMessages ?? 0} total inbox`,
      icon: Mail,
      href: "/admin/messages",
    },
    {
      label: "Skills Listed",
      value: stats?.totalSkills ?? 0,
      sub: `${stats?.totalExperiences ?? 0} roles logged`,
      icon: Layers,
      href: "/admin/skills",
    },
    {
      label: "Project Views",
      value: stats?.totalViews ?? 0,
      sub: "Across published work",
      icon: Eye,
      href: "/admin/projects",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
            Dashboard Overview
          </h2>
          <p className="text-sm text-[#A1A1AA]">
            Live snapshot of your PostgreSQL portfolio content and inquiries.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <ButtonLink href="/admin/projects" variant="primary" size="sm">
            Manage Projects
          </ButtonLink>
          <ButtonLink href="/admin/messages" variant="secondary" size="sm">
            Open Inbox
          </ButtonLink>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Link key={kpi.label} href={kpi.href}>
              <GlassCard interactive className="h-full">
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#7C3AED]/20 border border-[#C4B5FD]/15 text-[#DDD6FE]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#A1A1AA]" />
                </div>
                <p className="mt-4 font-display text-3xl font-bold text-[#F8FAFC]">
                  {kpi.value}
                </p>
                <p className="text-sm font-medium text-[#DDD6FE] mt-0.5">
                  {kpi.label}
                </p>
                <p className="text-xs text-[#A1A1AA] mt-0.5">{kpi.sub}</p>
              </GlassCard>
            </Link>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-[#F8FAFC] flex items-center gap-2">
              <Mail className="h-4 w-4 text-[#C4B5FD]" />
              Recent Contact Messages
            </h3>
            <Link
              href="/admin/messages"
              className="text-xs text-[#C4B5FD] hover:text-[#DDD6FE]"
            >
              View all
            </Link>
          </div>
          {data?.recentMessages?.length ? (
            <div className="space-y-3">
              {data.recentMessages.map((msg) => (
                <div
                  key={msg.id}
                  className="rounded-xl border border-[#C4B5FD]/10 bg-[#08060D]/55 p-3.5 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#F8FAFC] truncate">
                      {msg.subject}
                    </p>
                    <p className="text-xs text-[#A1A1AA] truncate">
                      {msg.name} ({msg.email})
                    </p>
                  </div>
                  <Badge variant={msg.status === "UNREAD" ? "purple" : "outline"}>
                    {msg.status}
                  </Badge>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-[#A1A1AA]">No messages received yet.</p>
          )}
        </GlassCard>

        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-[#F8FAFC] flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-[#C4B5FD]" />
              Recent Projects
            </h3>
            <Link
              href="/admin/projects"
              className="text-xs text-[#C4B5FD] hover:text-[#DDD6FE]"
            >
              View all
            </Link>
          </div>
          {data?.recentProjects?.length ? (
            <div className="space-y-3">
              {data.recentProjects.map((proj) => (
                <div
                  key={proj.id}
                  className="rounded-xl border border-[#C4B5FD]/10 bg-[#08060D]/55 p-3.5 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#F8FAFC] truncate">
                      {proj.title}
                    </p>
                    <p className="text-xs text-[#A1A1AA]">
                      {proj.category} • {proj.views} views
                    </p>
                  </div>
                  <Badge variant={proj.published ? "success" : "warning"}>
                    {proj.published ? "Published" : "Draft"}
                  </Badge>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-[#A1A1AA]">No projects created yet.</p>
          )}
        </GlassCard>
      </div>
    </div>
  );
}
