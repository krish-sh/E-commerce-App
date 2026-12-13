const pulse = "bg-gray-200 motion-safe:animate-pulse";

const CartItemSkeleton = () => (
  <div
    aria-hidden="true"
    className="flex gap-3 rounded-xl border border-gray-200 bg-white p-2 md:gap-4 md:p-3"
  >
    <div className={`h-24 w-24 shrink-0 rounded-lg md:h-28 md:w-28 ${pulse}`} />
    <div className="flex flex-1 flex-col">
      <div className={`h-3 w-16 rounded ${pulse}`} />
      <div className={`mt-2 h-4 w-3/4 rounded ${pulse}`} />
      <div className={`mt-2 h-3 w-24 rounded ${pulse}`} />
      <div className="mt-auto flex items-center justify-between pt-3">
        <div className={`h-11 w-28 rounded-xl md:h-9 ${pulse}`} />
        <div className={`h-5 w-16 rounded ${pulse}`} />
      </div>
    </div>
  </div>
);

export default CartItemSkeleton;