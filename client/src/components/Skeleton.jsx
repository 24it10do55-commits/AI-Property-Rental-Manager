export const StatCardSkeleton = ({ count = 4 }) => (
  <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="card-surface rounded-2xl p-5">
        <div className="skeleton h-10 w-10 rounded-xl" />
        <div className="skeleton mt-4 h-7 w-16 rounded-lg" />
        <div className="skeleton mt-2 h-3.5 w-28 rounded-md" />
      </div>
    ))}
  </div>
);

export const PropertyGridSkeleton = ({ count = 6 }) => (
  <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="card-surface overflow-hidden rounded-2xl">
        <div className="skeleton h-48 w-full" />
        <div className="space-y-3 p-5">
          <div className="skeleton h-5 w-20 rounded-full" />
          <div className="skeleton h-5 w-3/4 rounded-md" />
          <div className="skeleton h-3.5 w-1/2 rounded-md" />
          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
            <div className="skeleton h-5 w-24 rounded-md" />
            <div className="skeleton h-4 w-28 rounded-md" />
          </div>
        </div>
      </div>
    ))}
  </div>
);

export const ListSkeleton = ({ count = 4 }) => (
  <div className="space-y-3">
    {Array.from({ length: count }).map((_, i) => (
      <div
        key={i}
        className="card-surface flex items-center justify-between gap-4 rounded-2xl p-5"
      >
        <div className="flex-1 space-y-2.5">
          <div className="skeleton h-4 w-48 rounded-md" />
          <div className="skeleton h-3.5 w-32 rounded-md" />
        </div>
        <div className="skeleton h-7 w-20 rounded-full" />
      </div>
    ))}
  </div>
);

export const TableSkeleton = ({ rows = 5 }) => (
  <div className="card-surface overflow-hidden rounded-2xl">
    <div className="border-b border-slate-100 bg-slate-50/80 px-5 py-3.5">
      <div className="skeleton h-3.5 w-full max-w-md rounded" />
    </div>
    <div className="divide-y divide-slate-100">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center justify-between gap-4 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="skeleton h-10 w-10 rounded-full" />
            <div className="space-y-1.5">
              <div className="skeleton h-3.5 w-32 rounded" />
              <div className="skeleton h-3 w-44 rounded" />
            </div>
          </div>
          <div className="skeleton h-6 w-16 rounded-full" />
        </div>
      ))}
    </div>
  </div>
);

