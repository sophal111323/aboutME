"use client";

import * as React from "react";
import { toast } from "sonner";
import { ExternalLink, Pencil, Plus, Trash2 } from "lucide-react";
import {
  Badge,
  Button,
  FormField,
  GlassCard,
  Input,
  PageLoader,
} from "@/components/ui";
import type { SocialLinkData } from "@/types/portfolio";

const EMPTY = {
  id: "",
  platform: "",
  label: "",
  url: "",
  visible: true,
  sortOrder: 0,
};

export default function AdminSocialPage() {
  const [links, setLinks] = React.useState<SocialLinkData[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [form, setForm] = React.useState(EMPTY);
  const [saving, setSaving] = React.useState(false);

  const load = React.useCallback(async () => {
    try {
      const res = await fetch("/api/admin/social-links");
      const json = await res.json();
      if (json.success) setLinks(json.data);
    } catch {
      toast.error("Failed to load social links");
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    load();
  }, [load]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const url = form.id
        ? `/api/admin/social-links/${form.id}`
        : "/api/admin/social-links";
      const method = form.id ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          platform: form.platform,
          label: form.label,
          url: form.url,
          visible: form.visible,
          sortOrder: Number(form.sortOrder) || 0,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        toast.error(json?.error?.message || "Save failed");
        return;
      }
      toast.success(form.id ? "Link updated" : "Link added");
      setForm(EMPTY);
      await load();
    } catch {
      toast.error("Network error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this social link?")) return;
    const res = await fetch(`/api/admin/social-links/${id}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Link deleted");
      await load();
    } else {
      toast.error("Delete failed");
    }
  };

  if (loading) return <PageLoader label="Loading social links..." />;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
          Social Links
        </h2>
        <p className="text-sm text-[#A1A1AA]">
          Manage public profiles displayed in Hero, Contact, and Footer.
        </p>
      </div>

      <GlassCard variant="elevated">
        <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <FormField label="Platform" required className="md:col-span-3">
            <Input
              value={form.platform}
              onChange={(e) => setForm({ ...form, platform: e.target.value })}
              placeholder="github, linkedin, twitter"
              required
            />
          </FormField>
          <FormField label="Label" required className="md:col-span-3">
            <Input
              value={form.label}
              onChange={(e) => setForm({ ...form, label: e.target.value })}
              placeholder="GitHub"
              required
            />
          </FormField>
          <FormField label="URL" required className="md:col-span-4">
            <Input
              value={form.url}
              onChange={(e) => setForm({ ...form, url: e.target.value })}
              placeholder="https://github.com/username"
              required
            />
          </FormField>
          <div className="md:col-span-2">
            <Button type="submit" variant="primary" isLoading={saving} className="w-full">
              <Plus className="h-4 w-4" />
              {form.id ? "Update" : "Add"}
            </Button>
          </div>
        </form>
      </GlassCard>

      <div className="space-y-3">
        {links.map((item) => (
          <GlassCard key={item.id} interactive padding="sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-display font-semibold text-[#F8FAFC]">
                    {item.label}
                  </p>
                  <Badge variant={item.visible ? "success" : "outline"}>
                    {item.visible ? "Visible" : "Hidden"}
                  </Badge>
                </div>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#C4B5FD] hover:underline inline-flex items-center gap-1 truncate max-w-md"
                >
                  {item.url}
                  <ExternalLink className="h-3 w-3 shrink-0" />
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    setForm({
                      id: item.id,
                      platform: item.platform,
                      label: item.label,
                      url: item.url,
                      visible: item.visible,
                      sortOrder: item.sortOrder,
                    })
                  }
                >
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </Button>
                <Button
                  variant="danger"
                  size="icon"
                  onClick={() => handleDelete(item.id)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
