import { SearchX, Loader2 } from "lucide-react";

type EmptyStateProps = {
  title?: string;
  message?: string;
  actionLabel?: string;
  actionHref?: string;
};

export function EmptyState({ title = "No results found", message, actionLabel, actionHref }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-forest-900/20 bg-white/60 px-6 py-16 text-center">
      <SearchX size={32} className="mb-4 text-forest-900/30" />
      <h3 className="font-display text-xl text-forest-950">{title}</h3>
      {message && <p className="mt-2 max-w-md text-sm text-mountain-900/70">{message}</p>}
      {actionLabel && actionHref && (
        <a href={actionHref} className="btn-primary mt-6">
          {actionLabel}
        </a>
      )}
    </div>
  );
}

export function LoadingBlock({ label = "Loading…" }) {
  return (
    <div className="flex items-center justify-center gap-3 py-24 text-mountain-900/60">
      <Loader2 size={20} className="animate-spin" />
      <span className="text-sm">{label}</span>
    </div>
  );
}

export function TripCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border border-forest-900/10 bg-white">
      <div className="aspect-[4/3] animate-pulse bg-forest-900/10" />
      <div className="space-y-3 p-5">
        <div className="h-3 w-1/3 animate-pulse rounded bg-forest-900/10" />
        <div className="h-5 w-3/4 animate-pulse rounded bg-forest-900/10" />
        <div className="h-3 w-1/2 animate-pulse rounded bg-forest-900/10" />
        <div className="flex justify-between pt-3">
          <div className="h-6 w-20 animate-pulse rounded bg-forest-900/10" />
          <div className="h-9 w-24 animate-pulse rounded bg-forest-900/10" />
        </div>
      </div>
    </div>
  );
}
