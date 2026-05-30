import SkeletonCard from '@/components/SkeletonCard';

export default function Loading() {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="h-10 w-64 skeleton rounded-lg mx-auto mb-4" />
          <div className="h-5 w-96 skeleton rounded mx-auto" />
        </div>
        <div className="flex items-center justify-center mb-8">
          <div className="animate-spin rounded-full h-8 w-8 border-2 border-[var(--primary-accent)] border-t-transparent" role="status">
            <span className="sr-only">Loading...</span>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
