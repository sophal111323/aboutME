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

interface ProfileFormState {
  fullName: string;
  headline: string;
  subheadline: string;
  bio: string;
  shortBio: string;
  avatarUrl: string | null;
  resumeUrl: string;
  location: string;
  email: string;
  phone: string;
  availabilityStatus: string;
  yearsOfExperience: number;
  githubUsername: string;
}

export default function AdminProfilePage() {
  const [form, setForm] = React.useState<ProfileFormState | null>(null);
  const [saving, setSaving] = React.useState(false);

  React.useEffect(() => {
    fetch("/api/admin/profile")
      .then((r) => r.json())
      .then((json) => {
        if (json.success && json.data) {
          setForm({
            fullName: json.data.fullName || "",
            headline: json.data.headline || "",
            subheadline: json.data.subheadline || "",
            bio: json.data.bio || "",
            shortBio: json.data.shortBio || "",
            avatarUrl: json.data.avatarUrl || null,
            resumeUrl: json.data.resumeUrl || "",
            location: json.data.location || "",
            email: json.data.email || "",
            phone: json.data.phone || "",
            availabilityStatus: json.data.availabilityStatus || "",
            yearsOfExperience: json.data.yearsOfExperience ?? 1,
            githubUsername: json.data.githubUsername || "",
          });
        } else {
          toast.error(json?.error?.message || "Failed to load profile");
        }
      })
      .catch(() => toast.error("Network error loading profile"));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        toast.error(json?.error?.message || "Update failed");
        return;
      }
      toast.success("Profile updated and cache revalidated");
    } catch {
      toast.error("Failed to save profile");
    } finally {
      setSaving(false);
    }
  };

  if (!form) return <PageLoader label="Loading profile..." />;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
          Profile Management
        </h2>
        <p className="text-sm text-[#A1A1AA]">
          Update your hero headline, bio, avatar, availability, and contact details.
        </p>
      </div>

      <GlassCard variant="elevated" padding="lg">
        <form onSubmit={handleSave} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Full Name" required>
              <Input
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                required
              />
            </FormField>
            <FormField label="Public Email" required>
              <Input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </FormField>
          </div>

          <FormField label="Hero Headline" required>
            <Input
              value={form.headline}
              onChange={(e) => setForm({ ...form, headline: e.target.value })}
              required
            />
          </FormField>

          <FormField label="Subheadline" required>
            <Textarea
              value={form.subheadline}
              onChange={(e) => setForm({ ...form, subheadline: e.target.value })}
              className="min-h-[84px]"
              required
            />
          </FormField>

          <FormField label="Short Bio (About Header)" required>
            <Input
              value={form.shortBio}
              onChange={(e) => setForm({ ...form, shortBio: e.target.value })}
              required
            />
          </FormField>

          <FormField label="Full Bio" required>
            <Textarea
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              className="min-h-[140px]"
              required
            />
          </FormField>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <FormField label="Location" required>
              <Input
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                required
              />
            </FormField>
            <FormField label="Availability Status" required>
              <Input
                value={form.availabilityStatus}
                onChange={(e) =>
                  setForm({ ...form, availabilityStatus: e.target.value })
                }
                required
              />
            </FormField>
            <FormField label="Years of Experience" required>
              <Input
                type="number"
                min={0}
                max={60}
                value={form.yearsOfExperience}
                onChange={(e) =>
                  setForm({ ...form, yearsOfExperience: Number(e.target.value) })
                }
                required
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <FormField label="GitHub Username" required>
              <Input
                value={form.githubUsername}
                onChange={(e) =>
                  setForm({ ...form, githubUsername: e.target.value })
                }
                required
              />
            </FormField>
            <FormField label="Resume URL">
              <Input
                value={form.resumeUrl}
                onChange={(e) => setForm({ ...form, resumeUrl: e.target.value })}
                placeholder="/resume.pdf or https://..."
              />
            </FormField>
            <FormField label="Phone (Optional)">
              <Input
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </FormField>
          </div>

          <FormField label="Profile Avatar">
            <ImageUploader
              value={form.avatarUrl}
              onChange={(url) => setForm({ ...form, avatarUrl: url })}
              label="Upload Avatar Image"
            />
          </FormField>

          <div className="pt-2 flex justify-end">
            <Button type="submit" variant="primary" size="lg" isLoading={saving}>
              <Save className="h-4 w-4" />
              Save Profile
            </Button>
          </div>
        </form>
      </GlassCard>
    </div>
  );
}
