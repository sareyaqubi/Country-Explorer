export default function SkeletonCard() {
  return (
    <div className="rounded-xl overflow-hidden bg-[var(--card-bg)] border border-[var(--border)]">
      <div className="h-48 skeleton" />
      <div className="p-5 space-y-3">
        <div className="h-5 w-3/4 rounded skeleton" />
        <div className="h-4 w-1/2 rounded skeleton" />
        <div className="flex justify-between">
          <div className="h-5 w-16 rounded-full skeleton" />
          <div className="h-4 w-20 rounded skeleton" />
        </div>
        <div className="h-10 w-full rounded-lg skeleton" />
      </div>
    </div>
  );
}
