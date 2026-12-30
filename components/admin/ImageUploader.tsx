"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { UploadCloud, Loader2, X } from "lucide-react";

type ImageUploaderProps = {
  value: string;
  onChange: (url: string) => void;
  label?: string;
};

export default function ImageUploader({ value, onChange, label = "Image" }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleFile(file: File) {
    setError("");
    setUploading(true);
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      onChange(data.url);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div>
      {value ? (
        <div className="flex items-center gap-4">
          <div className="relative h-20 w-32 overflow-hidden rounded-md border border-forest-900/10">
            <Image src={value} alt="Uploaded preview" fill sizes="128px" className="object-cover" />
          </div>
          <div className="text-xs text-mountain-900/60">
            <p className="max-w-[220px] truncate">{value}</p>
            <button
              type="button"
              onClick={() => onChange("")}
              className="mt-1 inline-flex items-center gap-1 text-ember-600 hover:text-ember-700"
            >
              <X size={12} /> Remove
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex w-full flex-col items-center gap-2 rounded-md border border-dashed border-forest-900/25 px-4 py-6 text-xs text-mountain-900/60 transition hover:border-forest-700 hover:text-forest-800"
        >
          {uploading ? <Loader2 size={20} className="animate-spin" /> : <UploadCloud size={20} />}
          {uploading ? "Uploading…" : `Upload ${label.toLowerCase()} (JPG, PNG, WebP — max 8 MB)`}
        </button>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        className="hidden"
        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
      />
      {error && <p className="mt-1 text-xs text-ember-600">{error}</p>}
      <div className="mt-2 flex gap-2">
        <input
          type="text"
          placeholder="…or paste an image URL"
          className="field-input py-1.5 text-xs"
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          aria-label="Image URL"
        />
      </div>
    </div>
  );
}
