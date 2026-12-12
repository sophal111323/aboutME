"use client";

import * as React from "react";
import Image from "next/image";
import { toast } from "sonner";
import { ImagePlus, Loader2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui";

export interface ImageUploaderProps {
  value?: string | null;
  onChange: (url: string | null) => void;
  label?: string;
}

export function ImageUploader({
  value,
  onChange,
  label = "Upload Image",
}: ImageUploaderProps) {
  const [uploading, setUploading] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();

      if (!res.ok || !json.success) {
        toast.error(json?.error?.message || "Image upload failed");
        return;
      }

      onChange(json.data.url);
      toast.success("Image uploaded");
    } catch {
      toast.error("Upload error");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2.5">
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        onChange={handleFileChange}
        className="hidden"
      />

      {value ? (
        <div className="relative h-40 w-full rounded-xl overflow-hidden border border-[#C4B5FD]/20 bg-[#08060D]">
          <Image src={value} alt="Uploaded preview" fill className="object-cover" />
          <div className="absolute top-2 right-2 flex gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
            >
              Replace
            </Button>
            <Button
              type="button"
              variant="danger"
              size="icon"
              aria-label="Remove image"
              onClick={() => onChange(null)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="w-full h-32 rounded-xl border border-dashed border-[#C4B5FD]/25 bg-[#08060D]/50 hover:bg-[#7C3AED]/10 hover:border-[#C4B5FD]/45 transition-all flex flex-col items-center justify-center gap-2 text-xs text-[#A1A1AA] cursor-pointer"
        >
          {uploading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin text-[#C4B5FD]" />
              <span>Uploading...</span>
            </>
          ) : (
            <>
              <ImagePlus className="h-5 w-5 text-[#C4B5FD]" />
              <span className="font-medium text-[#DDD6FE]">{label}</span>
              <span>JPEG, PNG, WebP, or AVIF (max 5MB)</span>
            </>
          )}
        </button>
      )}
    </div>
  );
}
