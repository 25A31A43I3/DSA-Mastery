export default function Loading() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="space-y-2">
        <div className="h-3 w-36 rounded bg-[var(--bg-surface-muted)]" />
        <div className="h-8 w-72 rounded-lg bg-[var(--bg-surface-muted)]" />
        <div className="h-4 w-96 max-w-full rounded bg-[var(--bg-surface-muted)]" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="card-surface h-28 rounded-2xl bg-[var(--bg-surface-muted)]/60"
          />
        ))}
      </div>
      <div className="card-surface h-72 rounded-2xl bg-[var(--bg-surface-muted)]/50" />
    </div>
  );
}
