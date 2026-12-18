// app/files/[type]/loading.tsx or wherever your page is
'use client'

import SkeletonCard from '@/components/SkeletonCard'

export default function Loading() {
  return (
    <div className="page-container">
      <section className="w-full">
        <h1 className="h1 capitalize">Loading...</h1>
        <div className="total-size-section">
          <p className="body-1">
            Total: <span className="h5">--</span>
          </p>
        </div>
      </section>

      <section className="file-list">
        {Array.from({ length: 6 }).map((_, index) => (
          <SkeletonCard key={index} />
        ))}
      </section>
    </div>
  )
}
