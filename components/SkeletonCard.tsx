// components/SkeletonCard.tsx
import { Skeleton } from "@/components/ui/skeleton"

const SkeletonCard = () => {
  return (
    <div className="file-card space-y-3 rounded-xl border bg-muted p-4 shadow-sm">
      <div className="flex justify-between items-start">
        <Skeleton className="size-11 rounded-full" />
        <div className="flex flex-col items-end space-y-2">
          <Skeleton className="h-5 w-5 rounded" />
          <Skeleton className="h-4 w-12 rounded" />
        </div>
      </div>
      <div className="space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-2/3" />
        <Skeleton className="h-3 w-1/2" />
      </div>
    </div>
  )
}

export default SkeletonCard
