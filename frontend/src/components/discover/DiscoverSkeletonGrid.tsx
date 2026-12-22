export function DiscoverSkeletonGrid() {
  return (
    <div
      aria-label="Loading destinations"
      aria-busy="true"
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3"
    >
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-2xl border border-ucg-mist bg-card"
        >
          <div className="aspect-[4/3] w-full animate-pulse bg-ucg-mist" />
          <div className="p-5 space-y-3">
            <div className="h-3 w-24 animate-pulse rounded bg-ucg-mist" />
            <div className="h-5 w-44 animate-pulse rounded bg-ucg-mist" />
            <div className="space-y-1.5 pt-1">
              <div className="h-3.5 w-full animate-pulse rounded bg-ucg-mist/80" />
              <div className="h-3.5 w-4/5 animate-pulse rounded bg-ucg-mist/80" />
            </div>
            <div className="pt-4 border-t border-ucg-mist flex justify-between">
              <div className="h-4 w-28 animate-pulse rounded bg-ucg-mist" />
              <div className="h-5 w-16 animate-pulse rounded-full bg-ucg-mist" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
