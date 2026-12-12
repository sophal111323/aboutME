"use client";

import * as React from "react";
import { toast } from "sonner";
import { Save } from "lucide-react";
import {
  Button,
  FormField,
  GlassCard,
  Input,
  PageLoader,
  Textarea,
} from "@/components/ui";
import { ImageUploader } from "@/components/admin/ImageUploader";

interface SettingsFormState {
  siteTitle: string;
  siteDescription: string;
  seoKeywordsText: string;
  ogImageUrl: string | null;
  showGithubStats: boolean;
  showServices: boolean;
  maintenanceMode: boolean;
  footerText: string;
  analyticsId: string;
}

export default function AdminSettingsPage() {
  const [form, setForm] = React.useState<SettingsFormState | null>(null);
  const [saving, setSaving] = React.useState(false);

  React.useEffect(() => {
    fetch("/api/admin/settings")
      .then((r) => r.json())
      .then((json) => {
        if (json.success && json.data) {
          setForm({
            siteTitle: json.data.siteTitle || "",
            siteDescription: json.data.siteDescription || "",
            seoKeywordsText: Array.isArray(json.data.seoKeywords)
              ? json.data.seoKeywords.join(", ")
              : "",
            ogImageUrl: json.data.ogImageUrl || null,
            showGithubStats: Boolean(json.data.showGithubStats),
            showServices: Boolean(json.data.showServices),
            maintenanceMode: Boolean(json.data.maintenanceMode),
            footerText: json.data.footerText || "",
            analyticsId: json.data.analyticsId || "",
          });
        } else {
          toast.error("Failed to load settings");
        }
      })
      .catch(() => toast.error("Network error"));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          siteTitle: form.siteTitle,
          siteDescription: form.siteDescription,
          seoKeywords: form.seoKeywordsText
            .split(",")
            .map((k) => k.trim())
            .filter(Boolean),
          ogImageUrl: form.ogImageUrl,
          showGithubStats: form.showGithubStats,
          showServices: form.showServices,
          maintenanceMode: form.maintenanceMode,
          footerText: form.footerText,
          analyticsId: form.analyticsId || null,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        toast.error(json?.error?.message || "Failed to save settings");
        return;
      }
      toast.success("Website settings saved");
    } catch {
      toast.error("Network error");
    } finally {
      setSaving(false);
    }
  };

  if (!form) return <PageLoader label="Loading settings..." />;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
          Website Settings
        </h2>
        <p className="text-sm text-[#A1A1AA]">
          Configure SEO metadata, section visibility toggles, and footer copy.
        </p>
      </div>

      <GlassCard variant="elevated" padding="lg">
        <form onSubmit={handleSave} className="space-y-5">
          <FormField label="Site Title (SEO)" required>
            <Input
              value={form.siteTitle}
              onChange={(e) => setForm({ ...form, siteTitle: e.target.value })}
              required
            />
          </FormField>

          <FormField label="Site Description (SEO)" required>
            <Textarea
              value={form.siteDescription}
              onChange={(e) =>
                setForm({ ...form, siteDescription: e.target.value })
              }
              className="min-h-[84px]"
              required
            />
          </FormField>

          <FormField label="SEO Keywords (comma separated)">
            <Input
              value={form.seoKeywordsText}
              onChange={(e) =>
                setForm({ ...form, seoKeywordsText: e.target.value })
              }
            />
          </FormField>

          <FormField label="Footer Text" required>
            <Input
              value={form.footerText}
              onChange={(e) => setForm({ ...form, footerText: e.target.value })}
              required
            />
          </FormField>

          <FormField label="Analytics ID (Optional)">
            <Input
              value={form.analyticsId}
              onChange={(e) =>
                setForm({ ...form, analyticsId: e.target.value })
              }
              placeholder="G-XXXXXXXXXX"
            />
          </FormField>

          <FormField label="OpenGraph Social Preview Image">
            <ImageUploader
              value={form.ogImageUrl}
              onChange={(url) => setForm({ ...form, ogImageUrl: url })}
              label="Upload OG Image"
            />
          </FormField>

          <div className="pt-2 space-y-3 text-sm text-[#DDD6FE]">
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={form.showGithubStats}
                onChange={(e) =>
                  setForm({ ...form, showGithubStats: e.target.checked })
                }
                className="accent-[#7C3AED] h-4 w-4"
              />
              Show GitHub Statistics section on public portfolio
            </label>
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={form.showServices}
                onChange={(e) =>
                  setForm({ ...form, showServices: e.target.checked })
                }
                className="accent-[#7C3AED] h-4 w-4"
              />
              Show Services section on public portfolio
            </label>
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={form.maintenanceMode}
                onChange={(e) =>
                  setForm({ ...form, maintenanceMode: e.target.checked })
                }
                className="accent-[#7C3AED] h-4 w-4"
              />
              Enable Maintenance Mode flag
            </label>
          </div>

          <div className="pt-3 flex justify-end">
            <Button type="submit" variant="primary" size="lg" isLoading={saving}>
              <Save className="h-4 w-4" />
              Save Settings
            </Button>
          </div>
        </form>
      </GlassCard>
    </div>
  );
}
