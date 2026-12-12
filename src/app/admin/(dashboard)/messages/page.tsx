"use client";

import * as React from "react";
import { toast } from "sonner";
import { Archive, CheckCheck, Mail, Reply, Trash2 } from "lucide-react";
import { Badge, Button, GlassCard, PageLoader } from "@/components/ui";
import { cn } from "@/lib/utils";

interface ContactMessageItem {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "UNREAD" | "READ" | "REPLIED" | "ARCHIVED";
  createdAt: string;
}

const FILTERS = ["ALL", "UNREAD", "READ", "REPLIED", "ARCHIVED"] as const;

export default function AdminMessagesPage() {
  const [messages, setMessages] = React.useState<ContactMessageItem[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [filter, setFilter] = React.useState<(typeof FILTERS)[number]>("ALL");

  const load = React.useCallback(async () => {
    try {
      const url =
        filter === "ALL"
          ? "/api/admin/messages"
          : `/api/admin/messages?status=${filter}`;
      const res = await fetch(url);
      const json = await res.json();
      if (json.success) setMessages(json.data);
    } catch {
      toast.error("Failed to load messages");
    } finally {
      setLoading(false);
    }
  }, [filter]);

  React.useEffect(() => {
    load();
  }, [load]);

  const updateStatus = async (
    id: string,
    status: ContactMessageItem["status"]
  ) => {
    const res = await fetch(`/api/admin/messages/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      toast.success(`Marked as ${status.toLowerCase()}`);
      await load();
    } else {
      toast.error("Failed to update message");
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this message permanently?")) return;
    const res = await fetch(`/api/admin/messages/${id}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Message deleted");
      await load();
    } else {
      toast.error("Delete failed");
    }
  };

  if (loading) return <PageLoader label="Loading inbox..." />;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
          Contact Messages
        </h2>
        <p className="text-sm text-[#A1A1AA]">
          Review, triage, and reply to inquiries submitted from your portfolio.
        </p>
      </div>

      {/* Status Filters */}
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={cn(
              "rounded-xl px-3.5 py-2 text-xs font-medium border transition-all cursor-pointer",
              filter === f
                ? "bg-gradient-to-r from-[#7C3AED] to-[#9333EA] text-[#F8FAFC] border-transparent"
                : "bg-[#100B19]/60 text-[#A1A1AA] border-[#C4B5FD]/15 hover:text-[#F8FAFC]"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      {messages.length === 0 ? (
        <GlassCard className="text-center py-12">
          <Mail className="h-8 w-8 text-[#C4B5FD]/60 mx-auto mb-3" />
          <p className="text-sm text-[#A1A1AA]">
            No messages match this filter.
          </p>
        </GlassCard>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <GlassCard key={msg.id} interactive>
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display font-bold text-[#F8FAFC]">
                      {msg.subject}
                    </h3>
                    <Badge
                      variant={
                        msg.status === "UNREAD"
                          ? "purple"
                          : msg.status === "REPLIED"
                            ? "success"
                            : "outline"
                      }
                    >
                      {msg.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-[#C4B5FD] mt-1">
                    {msg.name} &lt;{msg.email}&gt; •{" "}
                    {new Date(msg.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#F8FAFC]/85 whitespace-pre-wrap rounded-xl bg-[#08060D]/60 border border-[#C4B5FD]/10 p-4">
                {msg.message}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <a
                  href={`mailto:${msg.email}?subject=${encodeURIComponent(`Re: ${msg.subject}`)}`}
                  onClick={() => updateStatus(msg.id, "REPLIED")}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#7C3AED]/20 border border-[#C4B5FD]/25 px-3.5 py-2 text-xs font-medium text-[#DDD6FE] hover:bg-[#7C3AED]/35 transition-colors"
                >
                  <Reply className="h-3.5 w-3.5" />
                  Reply via Email
                </a>

                <div className="flex items-center gap-2">
                  {msg.status === "UNREAD" && (
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => updateStatus(msg.id, "READ")}
                    >
                      <CheckCheck className="h-3.5 w-3.5" /> Mark Read
                    </Button>
                  )}
                  {msg.status !== "ARCHIVED" && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => updateStatus(msg.id, "ARCHIVED")}
                    >
                      <Archive className="h-3.5 w-3.5" /> Archive
                    </Button>
                  )}
                  <Button
                    variant="danger"
                    size="icon"
                    aria-label="Delete message"
                    onClick={() => handleDelete(msg.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
}
