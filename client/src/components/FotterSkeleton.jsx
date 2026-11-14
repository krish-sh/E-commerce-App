const block = "bg-white/10 motion-safe:animate-pulse";

const FooterSkeleton = () => (
  <footer aria-hidden="true" className="bg-[#17171A]">
    <div className="mx-auto max-w-7xl px-4 pt-8 md:px-6 md:pt-12">
      <div className="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-[1.6fr_1fr_1fr_1fr] md:gap-8">
        <div className="col-span-2 md:col-span-1">
          <div className={`h-7 w-28 rounded ${block}`} />
          <div className={`mt-3 h-4 w-full max-w-xs rounded ${block}`} />
          <div className={`mt-2 h-4 w-2/3 max-w-xs rounded ${block}`} />
        </div>
        {[0, 1, 2].map((i) => (
          <div key={i} className="space-y-3">
            <div className={`h-3 w-16 rounded ${block}`} />
            {[0, 1, 2, 3].map((j) => (
              <div key={j} className={`h-4 w-24 rounded ${block}`} />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-8 border-t border-white/10 py-5">
        <div className={`h-4 w-48 rounded ${block}`} />
      </div>
    </div>
  </footer>
);

export default FooterSkeleton;
