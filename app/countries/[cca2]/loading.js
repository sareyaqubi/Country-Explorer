export default function CountryDetailLoading() {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-10 w-24 skeleton rounded-lg mb-8" />
        <div className="rounded-2xl overflow-hidden bg-[var(--card-bg)] border border-[var(--border)] mb-8">
          <div className="grid md:grid-cols-2">
            <div className="h-64 md:h-96 skeleton" />
            <div className="p-8 md:p-10 space-y-4">
              <div className="h-8 w-48 skeleton rounded" />
              <div className="h-5 w-64 skeleton rounded" />
              <div className="grid grid-cols-2 gap-4 mt-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i}>
                    <div className="h-3 w-16 skeleton rounded mb-2" />
                    <div className="h-4 w-24 skeleton rounded" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
