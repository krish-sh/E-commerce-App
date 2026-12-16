const pulse = "bg-gray-200 motion-safe:animate-pulse";

const OrderCardSkeleton = () => (
  <div aria-hidden="true" className="rounded-xl border border-gray-200 bg-white">
    <div className="flex items-center justify-between gap-3 border-b border-gray-200 p-3 md:p-4">
      <div className="space-y-2">
        <div className={`h-4 w-24 rounded ${pulse}`} />
        <div className={`h-3 w-32 rounded ${pulse}`} />
      </div>
      <div className={`h-6 w-20 rounded-full ${pulse}`} />
    </div>
    <div className="space-y-3 p-3 md:p-4">
      {[0, 1].map((i) => (
        <div key={i} className="flex gap-3">
          <div className={`h-16 w-16 shrink-0 rounded-lg ${pulse}`} />
          <div className="flex-1 space-y-2">
            <div className={`h-4 w-3/4 rounded ${pulse}`} />
            <div className={`h-3 w-1/3 rounded ${pulse}`} />
          </div>
        </div>
      ))}
    </div>
    <div className="flex items-center justify-between border-t border-gray-200 p-3 md:p-4">
      <div className={`h-4 w-16 rounded ${pulse}`} />
      <div className={`h-5 w-20 rounded ${pulse}`} />
    </div>
  </div>
);

export default OrderCardSkeleton;