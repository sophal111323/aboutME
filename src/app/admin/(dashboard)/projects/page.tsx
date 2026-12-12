"use client";

import * as React from "react";
import { toast } from "sonner";
import { Eye, EyeOff, Pencil, Plus, Star, Trash2, X } from "lucide-react";
import {
  Badge,
  Button,
  FormField,
  GlassCard,
  Input,
  PageLoader,
  Textarea,
} from "@/components/ui";
import { ImageUploader } from "@/components/admin/ImageUploader";
import type { ProjectData } from "@/types/portfolio";

interface ProjectDraft {
  id?: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  coverImageUrl: string | null;
  techStackText: string;
  category: string;
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
  published: boolean;
  sortOrder: number;
}

const EMPTY_DRAFT: ProjectDraft = {
  title: "",
  slug: "",
  summary: "",
  description: "",
  coverImageUrl: null,
  techStackText: "Next.js, TypeScript, PostgreSQL",
  category: "Full-Stack",
  liveUrl: "",
  githubUrl: "",
  featured: false,
  published: true,
  sortOrder: 0,
};

export default function AdminProjectsPage() {
  const [projects, setProjects] = React.useState<ProjectData[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [draft, setDraft] = React.useState<ProjectDraft>(EMPTY_DRAFT);
  const [saving, setSaving] = React.useState(false);

  const loadProjects = React.useCallback(async () => {
    try {
      const res = await fetch("/api/admin/projects");
      const json = await res.json();
      if (json.success) setProjects(json.data);
      else toast.error(json?.error?.message || "Failed to load projects");
    } catch {
      toast.error("Failed to fetch projects");
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const openCreate = () => {
    setDraft(EMPTY_DRAFT);
    setModalOpen(true);
  };

  const openEdit = (p: ProjectData) => {
    setDraft({
      id: p.id,
      title: p.title,
      slug: p.slug,
      summary: p.summary,
      description: p.description,
      coverImageUrl: p.coverImageUrl ?? null,
      techStackText: p.techStack.join(", "),
      category: p.category,
      liveUrl: p.liveUrl || "",
      githubUrl: p.githubUrl || "",
      featured: p.featured,
      published: p.published,
      sortOrder: p.sortOrder,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        title: draft.title,
        ...(draft.slug.trim() ? { slug: draft.slug.trim() } : {}),
        summary: draft.summary,
        description: draft.description,
        coverImageUrl: draft.coverImageUrl,
        techStack: draft.techStackText
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        category: draft.category,
        liveUrl: draft.liveUrl || null,
        githubUrl: draft.githubUrl || null,
        featured: draft.featured,
        published: draft.published,
        sortOrder: Number(draft.sortOrder) || 0,
      };

      const url = draft.id
        ? `/api/admin/projects/${draft.id}`
        : "/api/admin/projects";
      const method = draft.id ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();

      if (!res.ok || !json.success) {
        toast.error(json?.error?.message || "Save failed");
        return;
      }

      toast.success(draft.id ? "Project updated" : "Project created");
      setModalOpen(false);
      await loadProjects();
    } catch {
      toast.error("Network error saving project");
    } finally {
      setSaving(false);
    }
  };

  const togglePublish = async (p: ProjectData) => {
    try {
      const res = await fetch(`/api/admin/projects/${p.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ published: !p.published }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        toast.error("Failed to update status");
        return;
      }
      toast.success(p.published ? "Project unpublished" : "Project published");
      await loadProjects();
    } catch {
      toast.error("Network error");
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this project permanently?")) return;
    try {
      const res = await fetch(`/api/admin/projects/${id}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        toast.error("Failed to delete project");
        return;
      }
      toast.success("Project deleted");
      await loadProjects();
    } catch {
      toast.error("Network error");
    }
  };

  if (loading) return <PageLoader label="Loading projects..." />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
            Project Management
          </h2>
          <p className="text-sm text-[#A1A1AA]">
            Create, edit, publish/unpublish, and upload cover images for projects.
          </p>
        </div>
        <Button variant="primary" onClick={openCreate}>
          <Plus className="h-4 w-4" />
          New Project
        </Button>
      </div>

      {projects.length === 0 ? (
        <GlassCard className="text-center py-12">
          <p className="text-[#A1A1AA] text-sm">No projects yet. Create your first one.</p>
        </GlassCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project) => (
            <GlassCard key={project.id} interactive>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <Badge variant={project.published ? "success" : "warning"}>
                      {project.published ? "Published" : "Draft"}
                    </Badge>
                    <Badge variant="purple">{project.category}</Badge>
                    {project.featured && (
                      <Badge variant="pastel">
                        <Star className="h-3 w-3" /> Featured
                      </Badge>
                    )}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#F8FAFC] truncate">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#A1A1AA] line-clamp-2">
                    {project.summary}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.techStack.slice(0, 5).map((t) => (
                  <Badge key={t} variant="outline" className="font-mono text-[10px]">
                    {t}
                  </Badge>
                ))}
              </div>

              <div className="mt-5 pt-3 border-t border-[#C4B5FD]/10 flex items-center justify-between gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => togglePublish(project)}
                >
                  {project.published ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" /> Unpublish
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" /> Publish
                    </>
                  )}
                </Button>
                <div className="flex items-center gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => openEdit(project)}
                  >
                    <Pencil className="h-3.5 w-3.5" /> Edit
                  </Button>
                  <Button
                    variant="danger"
                    size="icon"
                    aria-label="Delete project"
                    onClick={() => handleDelete(project.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      )}

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-surface-elevated rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                {draft.id ? "Edit Project" : "Create Project"}
              </h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setModalOpen(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField label="Title" required>
                  <Input
                    value={draft.title}
                    onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                    required
                  />
                </FormField>
                <FormField label="Category" required>
                  <Input
                    value={draft.category}
                    onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                    required
                  />
                </FormField>
              </div>

              <FormField label="Summary" required>
                <Input
                  value={draft.summary}
                  onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
                  required
                />
              </FormField>

              <FormField label="Full Description" required>
                <Textarea
                  value={draft.description}
                  onChange={(e) =>
                    setDraft({ ...draft, description: e.target.value })
                  }
                  required
                />
              </FormField>

              <FormField label="Tech Stack (comma separated)" required>
                <Input
                  value={draft.techStackText}
                  onChange={(e) =>
                    setDraft({ ...draft, techStackText: e.target.value })
                  }
                  placeholder="Next.js, TypeScript, PostgreSQL"
                  required
                />
              </FormField>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField label="Live URL">
                  <Input
                    value={draft.liveUrl}
                    onChange={(e) => setDraft({ ...draft, liveUrl: e.target.value })}
                    placeholder="https://..."
                  />
                </FormField>
                <FormField label="GitHub URL">
                  <Input
                    value={draft.githubUrl}
                    onChange={(e) =>
                      setDraft({ ...draft, githubUrl: e.target.value })
                    }
                    placeholder="https://github.com/..."
                  />
                </FormField>
              </div>

              <FormField label="Cover Image">
                <ImageUploader
                  value={draft.coverImageUrl}
                  onChange={(url) => setDraft({ ...draft, coverImageUrl: url })}
                  label="Upload Project Cover Image"
                />
              </FormField>

              <div className="flex flex-wrap items-center gap-6 pt-1 text-sm text-[#DDD6FE]">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.published}
                    onChange={(e) =>
                      setDraft({ ...draft, published: e.target.checked })
                    }
                    className="accent-[#7C3AED] h-4 w-4"
                  />
                  Published
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.featured}
                    onChange={(e) =>
                      setDraft({ ...draft, featured: e.target.checked })
                    }
                    className="accent-[#7C3AED] h-4 w-4"
                  />
                  Featured
                </label>
              </div>

              <div className="pt-4 border-t border-[#C4B5FD]/10 flex justify-end gap-3">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" variant="primary" isLoading={saving}>
                  {draft.id ? "Save Changes" : "Create Project"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
