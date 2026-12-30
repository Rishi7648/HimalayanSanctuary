"use client";

import { useEffect, useState } from "react";
import { Save, Loader2, CheckCircle2 } from "lucide-react";

const EDITABLE = [
  { key: "siteName", label: "Site name" },
  { key: "tagline", label: "Tagline" },
  { key: "email", label: "Contact email" },
  { key: "phone", label: "Phone" },
  { key: "whatsapp", label: "WhatsApp number" },
  { key: "address", label: "Address" },
  { key: "established", label: "Established year" },
  { key: "heroTitle", label: "Homepage hero title" },
  { key: "heroSubtitle", label: "Homepage hero subtitle", textarea: true },
  { key: "aboutShort", label: "Footer introduction", textarea: true },
  { key: "whatsappMessage", label: "WhatsApp default message" },
  { key: "stats", label: "Homepage statistics (JSON array)", textarea: true, mono: true },
  { key: "social", label: "Social links (JSON object)", textarea: true, mono: true },
];

export default function SettingsAdmin() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((r) => r.json())
      .then((data) => {
        const map: Record<string, string> = {};
        for (const row of data.settings || []) map[row.key] = row.value;
        setValues(map);
      })
      .finally(() => setLoading(false));
  }, []);

  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed");
      setMessage("Settings saved.");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p className="text-sm text-mountain-900/60">Loading settings…</p>;
  }

  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-2xl text-forest-950">Website settings</h1>
      <p className="mb-6 mt-1 text-sm text-mountain-900/60">Contact details, homepage copy and global configuration.</p>

      {error && <p className="mb-4 rounded-md border border-ember-600/30 bg-ember-50 p-3 text-sm text-ember-700">{error}</p>}
      {message && (
        <p className="mb-4 flex items-center gap-2 rounded-md border border-forest-600/30 bg-forest-50 p-3 text-sm text-forest-800">
          <CheckCircle2 size={16} /> {message}
        </p>
      )}

      <form onSubmit={save} className="space-y-5 rounded-xl border border-forest-900/10 bg-white p-6">
        {EDITABLE.map((f) => (
          <div key={f.key}>
            <label htmlFor={`setting-${f.key}`} className="field-label">
              {f.label}
            </label>
            {f.textarea ? (
              <textarea
                id={`setting-${f.key}`}
                rows={f.mono ? 6 : 3}
                className={`field-input ${f.mono ? "font-mono text-xs" : ""}`}
                value={values[f.key] || ""}
                onChange={(e) => setValues((prev) => ({ ...prev, [f.key]: e.target.value }))}
              />
            ) : (
              <input
                id={`setting-${f.key}`}
                className="field-input"
                value={values[f.key] || ""}
                onChange={(e) => setValues((prev) => ({ ...prev, [f.key]: e.target.value }))}
              />
            )}
          </div>
        ))}
        <button type="submit" disabled={saving} className="btn-primary text-xs">
          {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
          {saving ? "Saving…" : "Save settings"}
        </button>
      </form>
    </div>
  );
}
