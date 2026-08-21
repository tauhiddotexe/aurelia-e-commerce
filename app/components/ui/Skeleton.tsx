interface SkeletonProps {
  className?: string;
}

export function Skeleton({className = ''}: SkeletonProps) {
  return <div className={`skeleton ${className}`} />;
}

export function ProductCardSkeleton() {
  return (
    <div className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-surface-elevated">
        <Skeleton className="h-full w-full" />
      </div>
      <div className="mt-4 space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/3" />
      </div>
    </div>
  );
}

export function CollectionCardSkeleton() {
  return (
    <div className="relative aspect-[4/5] overflow-hidden bg-surface-elevated">
      <Skeleton className="h-full w-full" />
    </div>
  );
}

export function ProductGridSkeleton({count = 4}: {count?: number}) {
  return (
    <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
      {Array.from({length: count}).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
