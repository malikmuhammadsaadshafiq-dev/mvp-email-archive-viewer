'use client'

export function SkeletonCard() {
  return (
    <div className="bg-white rounded-[2rem] shadow-[0_8px_30px_rgba(0,0,0,.06)] border border-gray-100 p-6">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-full skeleton-shimmer flex-shrink-0" />
        <div className="flex-1 space-y-3 w-full">
          <div className="h-4 w-1/3 skeleton-shimmer rounded" />
          <div className="h-3 w-1/4 skeleton-shimmer rounded" />
          <div className="h-5 w-3/4 skeleton-shimmer rounded" />
          <div className="h-3 w-full skeleton-shimmer rounded" />
          <div className="h-3 w-2/3 skeleton-shimmer rounded" />
        </div>
      </div>
    </div>
  )
}