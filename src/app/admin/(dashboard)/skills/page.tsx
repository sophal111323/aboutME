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
} from "@/components/ui";
import type { SkillData } from "@/types/portfolio";

const EMPTY = {
  id: "",
  name: "",
  category: "Frontend",
  proficiency: 90,
  featured: false,
  sortOrder: 0,
};

export default function AdminSkillsPage() {
  const [skills, setSkills] = React.useState<SkillData[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [form, setForm] = React.useState(EMPTY);
  const [saving, setSaving] = React.useState(false);

  const load = React.useCallback(async () => {
    try {
      const res = await fetch("/api/admin/skills");
      const json = await res.json();
      if (json.success) setSkills(json.data);
    } catch {
      toast.error("Failed to load skills");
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
      const url = form.id ? `/api/admin/skills/${form.id}` : "/api/admin/skills";
      const method = form.id ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          category: form.category,
          proficiency: Number(form.proficiency),
          featured: form.featured,
          sortOrder: Number(form.sortOrder),
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        toast.error(json?.error?.message || "Failed to save skill");
        return;
      }
      toast.success(form.id ? "Skill updated" : "Skill added");
      setForm(EMPTY);
      await load();
    } catch {
      toast.error("Network error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this skill?")) return;
    const res = await fetch(`/api/admin/skills/${id}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Skill deleted");
      await load();
    } else {
      toast.error("Delete failed");
    }
  };

  if (loading) return <PageLoader label="Loading skills..." />;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
          Skills Management
        </h2>
        <p className="text-sm text-[#A1A1AA]">
          Add, update, and categorize technical skills and proficiency levels.
        </p>
      </div>

      <GlassCard variant="elevated">
        <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <FormField label="Skill Name" required className="md:col-span-4">
            <Input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. TypeScript"
              required
            />
          </FormField>
          <FormField label="Category" required className="md:col-span-3">
            <Input
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              placeholder="Frontend, Backend..."
              required
            />
          </FormField>
          <FormField label={`Proficiency (${form.proficiency}%)`} className="md:col-span-3">
            <input
              type="range"
              min={0}
              max={100}
              value={form.proficiency}
              onChange={(e) =>
                setForm({ ...form, proficiency: Number(e.target.value) })
              }
              className="w-full accent-[#7C3AED] h-10"
            />
          </FormField>
          <div className="md:col-span-2 flex gap-2">
            <Button type="submit" variant="primary" isLoading={saving} className="w-full">
              <Plus className="h-4 w-4" />
              {form.id ? "Update" : "Add"}
            </Button>
          </div>
        </form>
      </GlassCard>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {skills.map((skill) => (
          <GlassCard key={skill.id} interactive padding="sm">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="font-display font-semibold text-[#F8FAFC]">
                  {skill.name}
                </p>
                <p className="text-xs text-[#A1A1AA]">{skill.category}</p>
              </div>
              <Badge variant="purple">{skill.proficiency}%</Badge>
            </div>
            <div className="mt-3 flex justify-end gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() =>
                  setForm({
                    id: skill.id,
                    name: skill.name,
                    category: skill.category,
                    proficiency: skill.proficiency,
                    featured: skill.featured,
                    sortOrder: skill.sortOrder,
                  })
                }
              >
                <Pencil className="h-3.5 w-3.5" /> Edit
              </Button>
              <Button
                variant="danger"
                size="icon"
                onClick={() => handleDelete(skill.id)}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
