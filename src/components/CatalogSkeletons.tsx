import React from 'react';

interface CatalogSkeletonsProps {
  count?: number;
}

export const CatalogSkeletons: React.FC<CatalogSkeletonsProps> = ({ count = 6 }) => {
  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      role="status"
      aria-live="polite"
      aria-label="Carregando profissionais do catálogo"
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-white dark:bg-[#263B32] rounded-2xl overflow-hidden border border-[#263B32]/10 dark:border-white/10 shadow-sm flex flex-col"
        >
          {/* Image area matching h-64 */}
          <div className="relative h-64 bg-[#E8BFA7]/25 dark:bg-white/5 skeleton-shimmer">
            <div className="absolute top-3 left-3 h-6 w-28 rounded-full bg-white/60 dark:bg-white/10" />
            <div className="absolute top-3 right-3 h-9 w-9 rounded-full bg-white/70 dark:bg-white/10" />
            <div className="absolute bottom-3 right-3 h-6 w-20 rounded-full bg-white/70 dark:bg-white/10" />
          </div>

          {/* Card body matching real card field order */}
          <div className="p-6 flex-1 flex flex-col">
            <div className="h-5 w-2/3 rounded-md bg-[#263B32]/10 dark:bg-white/10 skeleton-shimmer" />
            <div className="h-3.5 w-1/2 rounded-md bg-[#A65B45]/20 dark:bg-[#E8BFA7]/15 mt-2 skeleton-shimmer" />

            <div className="space-y-2 mt-4">
              <div className="h-3.5 w-full rounded-md bg-[#263B32]/8 dark:bg-white/8 skeleton-shimmer" />
              <div className="h-3.5 w-5/6 rounded-md bg-[#263B32]/8 dark:bg-white/8 skeleton-shimmer" />
            </div>

            <div className="mt-4 flex gap-1.5">
              <div className="h-5 w-20 rounded-md bg-[#E8BFA7]/30 dark:bg-white/10 skeleton-shimmer" />
              <div className="h-5 w-16 rounded-md bg-[#E8BFA7]/30 dark:bg-white/10 skeleton-shimmer" />
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-white/10 flex items-center justify-between">
              <div className="h-3.5 w-28 rounded-md bg-[#263B32]/8 dark:bg-white/8 skeleton-shimmer" />
              <div className="h-3.5 w-20 rounded-md bg-[#263B32]/8 dark:bg-white/8 skeleton-shimmer" />
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100 dark:border-white/10 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="space-y-1.5">
                  <div className="h-3 w-16 rounded bg-[#263B32]/8 dark:bg-white/8 skeleton-shimmer" />
                  <div className="h-5 w-24 rounded bg-[#263B32]/12 dark:bg-white/12 skeleton-shimmer" />
                </div>
                <div className="h-8 w-24 rounded-lg bg-[#F5EFE6] dark:bg-white/10 skeleton-shimmer" />
              </div>

              <div className="flex items-center gap-2">
                <div className="flex-1 h-9 rounded-lg bg-[#435B50]/12 dark:bg-white/10 skeleton-shimmer" />
                <div className="flex-1 h-9 rounded-lg bg-[#A65B45]/25 dark:bg-[#A65B45]/30 skeleton-shimmer" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
