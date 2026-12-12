"use client";

import * as React from "react";
import { toast } from "sonner";
import { Pencil, Plus, Trash2 } from "lucide-react";
import {
  Badge,
  Button,
  FormField,
  GlassCard,
  Input,
  PageLoader,
  Textarea,
} from "@/components/ui";
import type { ExperienceData } from "@/types/portfolio";

const EMPTY = {
  id: "",
  company: "",
  role: "",
  location: "Remote",
  employmentType: "Full-time",
  startDate: "",
  endDate: "",
  isCurrent: false,
  description: "",
  highlightsText: "",
  techStackText: "",
  companyUrl: "",
  sortOrder: 0,
};

export default function AdminExperiencePage() {
  const [items, setItems] = React.useState<ExperienceData[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [form, setForm] = React.useState(EMPTY);
  const [saving, setSaving] = React.useState(false);

  const load = React.useCallback(async () => {
    try {
      const res = await fetch("/api/admin/experience");
      const json = await res.json();
      if (json.success) setItems(json.data);
    } catch {
      toast.error("Failed to load experience");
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
      const payload = {
        company: form.company,
        role: form.role,
        location: form.location,
        employmentType: form.employmentType,
        startDate: form.startDate,
        endDate: form.isCurrent || !form.endDate ? null : form.endDate,
        isCurrent: form.isCurrent,
        description: form.description,
        highlights: form.highlightsText
          .split("\n")
          .map((l) => l.trim())
          .filter(Boolean),
        techStack: form.techStackText
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        companyUrl: form.companyUrl || null,
        sortOrder: Number(form.sortOrder) || 0,
      };

      const url = form.id
        ? `/api/admin/experience/${form.id}`
        : "/api/admin/experience";
      const method = form.id ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        toast.error(json?.error?.message || "Failed to save experience");
        return;
      }
      toast.success(form.id ? "Experience updated" : "Experience added");
      setForm(EMPTY);
      await load();
    } catch {
      toast.error("Network error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this experience entry?")) return;
    const res = await fetch(`/api/admin/experience/${id}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Experience deleted");
      await load();
    } else {
      toast.error("Delete failed");
    }
  };

  if (loading) return <PageLoader label="Loading experience..." />;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
          Experience Management
        </h2>
        <p className="text-sm text-[#A1A1AA]">
          Maintain your career timeline, role highlights, and technologies used.
        </p>
      </div>

      <GlassCard variant="elevated">
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <FormField label="Company" required>
              <Input
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                required
              />
            </FormField>
            <FormField label="Role / Title" required>
              <Input
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                required
              />
            </FormField>
            <FormField label="Location" required>
              <Input
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                required
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <FormField label="Start Date" required>
              <Input
                type="date"
                value={form.startDate}
                onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                required
              />
            </FormField>
            <FormField label="End Date">
              <Input
                type="date"
                disabled={form.isCurrent}
                value={form.endDate}
                onChange={(e) => setForm({ ...form, endDate: e.target.value })}
              />
            </FormField>
            <label className="inline-flex items-center gap-2 text-sm text-[#DDD6FE] pt-5 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isCurrent}
                onChange={(e) =>
                  setForm({ ...form, isCurrent: e.target.checked })
                }
                className="accent-[#7C3AED] h-4 w-4"
              />
              Currently working here
            </label>
          </div>

          <FormField label="Description" required>
            <Textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="min-h-[84px]"
              required
            />
          </FormField>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Highlights (one per line)">
              <Textarea
                value={form.highlightsText}
                onChange={(e) =>
                  setForm({ ...form, highlightsText: e.target.value })
                }
                className="min-h-[84px]"
              />
            </FormField>
            <FormField label="Tech Stack (comma separated)">
              <Input
                value={form.techStackText}
                onChange={(e) =>
                  setForm({ ...form, techStackText: e.target.value })
                }
                placeholder="Next.js, TypeScript, PostgreSQL"
              />
            </FormField>
          </div>

          <div className="flex justify-end gap-2">
            {form.id && (
              <Button type="button" variant="ghost" onClick={() => setForm(EMPTY)}>
                Cancel Edit
              </Button>
            )}
            <Button type="submit" variant="primary" isLoading={saving}>
              <Plus className="h-4 w-4" />
              {form.id ? "Update Role" : "Add Role"}
            </Button>
          </div>
        </form>
      </GlassCard>

      <div className="space-y-3">
        {items.map((exp) => (
          <GlassCard key={exp.id} interactive>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display font-bold text-[#F8FAFC]">
                    {exp.role}
                  </h3>
                  {exp.isCurrent && <Badge variant="success">Current</Badge>}
                </div>
                <p className="text-sm text-[#C4B5FD]">
                  {exp.company} • {exp.location}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    setForm({
                      id: exp.id,
                      company: exp.company,
                      role: exp.role,
                      location: exp.location,
                      employmentType: exp.employmentType,
                      startDate: exp.startDate.slice(0, 10),
                      endDate: exp.endDate ? exp.endDate.slice(0, 10) : "",
                      isCurrent: exp.isCurrent,
                      description: exp.description,
                      highlightsText: exp.highlights.join("\n"),
                      techStackText: exp.techStack.join(", "),
                      companyUrl: exp.companyUrl || "",
                      sortOrder: exp.sortOrder,
                    })
                  }
                >
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </Button>
                <Button
                  variant="danger"
                  size="icon"
                  onClick={() => handleDelete(exp.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
