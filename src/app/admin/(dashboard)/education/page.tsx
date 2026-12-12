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
import type { EducationData } from "@/types/portfolio";

const EMPTY = {
  id: "",
  institution: "",
  degree: "",
  fieldOfStudy: "",
  location: "",
  startDate: "",
  endDate: "",
  isCurrent: false,
  grade: "",
  description: "",
};

export default function AdminEducationPage() {
  const [items, setItems] = React.useState<EducationData[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [form, setForm] = React.useState(EMPTY);
  const [saving, setSaving] = React.useState(false);

  const load = React.useCallback(async () => {
    try {
      const res = await fetch("/api/admin/education");
      const json = await res.json();
      if (json.success) setItems(json.data);
    } catch {
      toast.error("Failed to load education");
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
        ? `/api/admin/education/${form.id}`
        : "/api/admin/education";
      const method = form.id ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          institution: form.institution,
          degree: form.degree,
          fieldOfStudy: form.fieldOfStudy,
          location: form.location || null,
          startDate: form.startDate,
          endDate: form.isCurrent || !form.endDate ? null : form.endDate,
          isCurrent: form.isCurrent,
          grade: form.grade || null,
          description: form.description || null,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        toast.error(json?.error?.message || "Save failed");
        return;
      }
      toast.success(form.id ? "Education updated" : "Education added");
      setForm(EMPTY);
      await load();
    } catch {
      toast.error("Network error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this education entry?")) return;
    const res = await fetch(`/api/admin/education/${id}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Education deleted");
      await load();
    } else {
      toast.error("Delete failed");
    }
  };

  if (loading) return <PageLoader label="Loading education..." />;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
          Education Management
        </h2>
        <p className="text-sm text-[#A1A1AA]">
          Manage degrees, universities, and academic highlights.
        </p>
      </div>

      <GlassCard variant="elevated">
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <FormField label="Institution" required>
              <Input
                value={form.institution}
                onChange={(e) =>
                  setForm({ ...form, institution: e.target.value })
                }
                required
              />
            </FormField>
            <FormField label="Degree" required>
              <Input
                value={form.degree}
                onChange={(e) => setForm({ ...form, degree: e.target.value })}
                required
              />
            </FormField>
            <FormField label="Field of Study" required>
              <Input
                value={form.fieldOfStudy}
                onChange={(e) =>
                  setForm({ ...form, fieldOfStudy: e.target.value })
                }
                required
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
            <FormField label="Grade / GPA">
              <Input
                value={form.grade}
                onChange={(e) => setForm({ ...form, grade: e.target.value })}
                placeholder="GPA 3.85 / 4.0"
              />
            </FormField>
          </div>

          <FormField label="Description">
            <Textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="min-h-[80px]"
            />
          </FormField>

          <div className="flex justify-end gap-2">
            {form.id && (
              <Button type="button" variant="ghost" onClick={() => setForm(EMPTY)}>
                Cancel
              </Button>
            )}
            <Button type="submit" variant="primary" isLoading={saving}>
              <Plus className="h-4 w-4" />
              {form.id ? "Update" : "Add Education"}
            </Button>
          </div>
        </form>
      </GlassCard>

      <div className="space-y-3">
        {items.map((ed) => (
          <GlassCard key={ed.id} interactive>
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display font-bold text-[#F8FAFC]">
                    {ed.degree} — {ed.fieldOfStudy}
                  </h3>
                  {ed.grade && <Badge variant="pastel">{ed.grade}</Badge>}
                </div>
                <p className="text-sm text-[#C4B5FD]">{ed.institution}</p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    setForm({
                      id: ed.id,
                      institution: ed.institution,
                      degree: ed.degree,
                      fieldOfStudy: ed.fieldOfStudy,
                      location: ed.location || "",
                      startDate: ed.startDate.slice(0, 10),
                      endDate: ed.endDate ? ed.endDate.slice(0, 10) : "",
                      isCurrent: ed.isCurrent,
                      grade: ed.grade || "",
                      description: ed.description || "",
                    })
                  }
                >
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </Button>
                <Button
                  variant="danger"
                  size="icon"
                  onClick={() => handleDelete(ed.id)}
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
