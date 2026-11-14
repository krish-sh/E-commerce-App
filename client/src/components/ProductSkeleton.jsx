const ProductCardSkeleton = () => {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white motion-safe:animate-pulse md:rounded-lg"
    >
      {/* image: square on mobile, 4:3 on desktop (same as the real card) */}
      <div className="aspect-square bg-gray-200 md:aspect-[4/3]" />

      <div className="p-2 md:p-2.5">
        <div className="h-3 w-1/3 rounded bg-gray-200" />
        <div className="mt-2 h-4 w-full rounded bg-gray-200" />
        <div className="mt-1.5 h-4 w-2/3 rounded bg-gray-200" />
        <div className="mt-3 h-5 w-1/2 rounded bg-gray-200" />
      </div>

      <div className="mt-auto p-2 pt-0 md:p-2.5 md:pt-0">
        <div className="h-11 w-full rounded-xl bg-gray-200 md:h-9 md:rounded-lg" />
      </div>
    </div>
  );
};

export default ProductCardSkeleton;
