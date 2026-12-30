"use client";

import { useCallback, useEffect, useState } from "react";
import { Pencil, Trash2, Plus, Search, X, Loader2, AlertCircle } from "lucide-react";
import ImageUploader from "@/components/admin/ImageUploader";

/* Row shape for records fetched from /api/admin/<resource>. Values are dynamic
   API/JSON payloads, so they are intentionally loosely typed (Record<string, any>). */
export type ResourceItem = { id: string } & Record<string, any>;

export type ResourceColumn = {
  key: string;
  label: string;
  render?: (item: ResourceItem) => React.ReactNode;
};

export type ResourceFieldOption = { value: string; label: string };

export type ResourceField = {
  name: string;
  label: string;
  /** "text" (default) | "textarea" | "number" | "checkbox" | "select" | "list" | "image" | "date" */
  type?: string;
  required?: boolean;
  full?: boolean;
  rows?: number;
  options?: ResourceFieldOption[];
  default?: unknown;
};

type ResourceAdminProps = {
  title: string;
  resource: string;
  columns: ResourceColumn[];
  fields: ResourceField[];
  allowDelete?: boolean;
};

/** Generic admin CRUD screen for simple content collections. */
export default function ResourceAdmin({ title, resource, columns, fields, allowDelete = true }: ResourceAdminProps) {
  const [items, setItems] = useState<ResourceItem[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState<ResourceItem | "new" | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/${resource}?q=${encodeURIComponent(q)}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load");
      setItems(data.items);
      setTotal(data.total);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }, [resource, q]);

  useEffect(() => {
    load();
  }, [load]);

  async function handleSave(values: Record<string, unknown>) {
    setSaving(true);
    setError("");
    try {
      const isNew = editing === "new";
      // When saving, `editing` is guaranteed to be an item (not null/"new") in this branch.
      const url = isNew ? `/api/admin/${resource}` : `/api/admin/${resource}/${(editing as ResourceItem).id}`;
      const res = await fetch(url, {
        method: isNew ? "POST" : "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed");
      setEditing(null);
      await load();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(item: ResourceItem) {
    const label = item.title || item.name || item.question || item.customerName || "this record";
    if (!window.confirm(`Delete “${label}”? This cannot be undone.`)) return;
    setError("");
    try {
      const res = await fetch(`/api/admin/${resource}/${item.id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Delete failed");
      await load();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : String(e));
    }
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl text-forest-950">{title}</h1>
          <p className="mt-1 text-sm text-mountain-900/60">
            {total} {total === 1 ? "record" : "records"}
          </p>
        </div>
        <button type="button" onClick={() => setEditing("new")} className="btn-primary text-xs">
          <Plus size={15} /> Add {title.replace(/s$/, "")}
        </button>
      </div>

      <div className="mb-4 flex max-w-md items-center gap-2">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-mountain-900/40" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search…"
            className="field-input pl-9"
            aria-label={`Search ${title}`}
          />
        </div>
      </div>

      {error && (
        <div className="mb-4 flex items-center gap-2 rounded-md border border-ember-600/30 bg-ember-50 p-3 text-sm text-ember-700">
          <AlertCircle size={16} /> {error}
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-forest-900/10 bg-white">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-forest-50 text-xs uppercase tracking-wider text-mountain-900/60">
            <tr>
              {columns.map((c) => (
                <th key={c.key} className="px-4 py-3 font-semibold">
                  {c.label}
                </th>
              ))}
              <th className="px-4 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-forest-900/5">
            {loading ? (
              <tr>
                <td colSpan={columns.length + 1} className="px-4 py-12 text-center text-mountain-900/50">
                  <Loader2 size={18} className="mx-auto animate-spin" />
                </td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={columns.length + 1} className="px-4 py-12 text-center text-mountain-900/50">
                  No records yet.
                </td>
              </tr>
            ) : (
              items.map((item) => (
                <tr key={item.id} className="hover:bg-forest-50/40">
                  {columns.map((c) => (
                    <td key={c.key} className="px-4 py-3 align-middle">
                      {c.render ? c.render(item) : String(item[c.key] ?? "—")}
                    </td>
                  ))}
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => setEditing(item)}
                      className="rounded-md p-1.5 text-forest-700 hover:bg-forest-50"
                      aria-label="Edit"
                    >
                      <Pencil size={15} />
                    </button>
                    {allowDelete && (
                      <button
                        type="button"
                        onClick={() => handleDelete(item)}
                        className="rounded-md p-1.5 text-ember-600 hover:bg-ember-50"
                        aria-label="Delete"
                      >
                        <Trash2 size={15} />
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {editing && (
        <ResourceModal
          title={editing === "new" ? `Add ${title.replace(/s$/, "")}` : `Edit ${title.replace(/s$/, "")}`}
          fields={fields}
          initial={editing === "new" ? {} : editing}
          saving={saving}
          onClose={() => setEditing(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}

type ResourceModalProps = {
  title: string;
  fields: ResourceField[];
  /** Form values are heterogeneous JSON payloads, hence Record<string, any>. */
  initial: Record<string, any>;
  saving: boolean;
  onClose: () => void;
  onSave: (values: Record<string, unknown>) => void | Promise<void>;
};

function ResourceModal({ title, fields, initial, saving, onClose, onSave }: ResourceModalProps) {
  const [values, setValues] = useState<Record<string, any>>(() => {
    const v: Record<string, any> = {};
    for (const f of fields) {
      const initialVal = initial[f.name];
      v[f.name] = initialVal !== undefined && initialVal !== null ? initialVal : (f.default ?? (f.type === "checkbox" ? false : f.type === "list" ? [] : ""));
    }
    return v;
  });
  const [error, setError] = useState("");

  const set = (name: string, value: unknown) => setValues((prev) => ({ ...prev, [name]: value }));

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    for (const f of fields) {
      if (f.required && !String(values[f.name] ?? "").trim()) {
        setError(`${f.label} is required.`);
        return;
      }
    }
    const payload: Record<string, any> = { ...values };
    for (const f of fields) {
      if (f.type === "number") payload[f.name] = values[f.name] === "" ? null : Number(values[f.name]);
      if (f.type === "list") payload[f.name] = String(values[f.name] || "").split("\n").map((s) => s.trim()).filter(Boolean);
      if (f.type === "checkbox") payload[f.name] = Boolean(values[f.name]);
      if (f.type === "date" && values[f.name]) payload[f.name] = new Date(values[f.name]).toISOString();
    }
    onSave(payload);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-forest-950/50 p-4 sm:p-8" role="dialog" aria-modal="true">
      <div className="w-full max-w-2xl rounded-xl bg-white p-6 shadow-lift">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-display text-xl text-forest-950">{title}</h2>
          <button type="button" onClick={onClose} className="rounded-md p-1.5 text-mountain-900/60 hover:bg-forest-50" aria-label="Close">
            <X size={18} />
          </button>
        </div>

        {error && (
          <p className="mb-4 rounded-md border border-ember-600/30 bg-ember-50 p-3 text-sm text-ember-700">{error}</p>
        )}

        <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
          {fields.map((f) => {
            const span = f.full ? "sm:col-span-2" : "";
            if (f.type === "textarea") {
              return (
                <div key={f.name} className={span}>
                  <label className="field-label" htmlFor={`field-${f.name}`}>{f.label}</label>
                  <textarea id={`field-${f.name}`} rows={f.rows || 4} className="field-input" value={values[f.name] || ""} onChange={(e) => set(f.name, e.target.value)} />
                </div>
              );
            }
            if (f.type === "list") {
              return (
                <div key={f.name} className={span}>
                  <label className="field-label" htmlFor={`field-${f.name}`}>{f.label} <span className="text-xs font-normal text-mountain-900/50">(one per line)</span></label>
                  <textarea id={`field-${f.name}`} rows={4} className="field-input" value={Array.isArray(values[f.name]) ? values[f.name].join("\n") : values[f.name] || ""} onChange={(e) => set(f.name, e.target.value)} />
                </div>
              );
            }
            if (f.type === "checkbox") {
              return (
                <label key={f.name} className="flex items-center gap-2 text-sm font-medium text-forest-950">
                  <input type="checkbox" className="h-4 w-4 rounded border-forest-900/30 text-forest-700 focus:ring-forest-700" checked={!!values[f.name]} onChange={(e) => set(f.name, e.target.checked)} />
                  {f.label}
                </label>
              );
            }
            if (f.type === "select") {
              // cast below: "select" fields always define `options` in their definition
              return (
                <div key={f.name} className={span}>
                  <label className="field-label" htmlFor={`field-${f.name}`}>{f.label}</label>
                  <select id={`field-${f.name}`} className="field-input" value={values[f.name] || ""} onChange={(e) => set(f.name, e.target.value)}>
                    <option value="">Select…</option>
                    {(f.options as ResourceFieldOption[]).map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                </div>
              );
            }
            if (f.type === "image") {
              return (
                <div key={f.name} className={span}>
                  <label className="field-label">{f.label}</label>
                  <ImageUploader value={values[f.name] || ""} onChange={(url) => set(f.name, url)} />
                </div>
              );
            }
            return (
              <div key={f.name} className={span}>
                <label className="field-label" htmlFor={`field-${f.name}`}>{f.label}</label>
                <input
                  id={`field-${f.name}`}
                  type={f.type === "number" ? "number" : f.type === "date" ? "date" : "text"}
                  className="field-input"
                  value={values[f.name] ?? ""}
                  onChange={(e) => set(f.name, e.target.value)}
                />
              </div>
            );
          })}
          <div className="flex justify-end gap-2 border-t border-forest-900/10 pt-4 sm:col-span-2">
            <button type="button" onClick={onClose} className="btn-outline text-xs">Cancel</button>
            <button type="submit" disabled={saving} className="btn-primary text-xs">
              {saving ? <Loader2 size={14} className="animate-spin" /> : null} Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
