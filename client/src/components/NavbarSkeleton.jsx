const block = "bg-gray-200 motion-safe:animate-pulse";

const NavbarSkeleton = () => (
  <>
    <header
      aria-hidden="true"
      className="sticky top-0 z-50 border-b border-gray-200 bg-white"
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4">
        <div className={`h-8 w-8 rounded md:hidden ${block}`} />
        <div className={`h-6 w-24 rounded ${block}`} />
        <div className={`hidden h-10 w-28 rounded-xl md:block ${block}`} />
        <div
          className={`hidden h-11 max-w-xl flex-1 rounded-xl md:block ${block}`}
        />
        <div className="hidden gap-2 md:flex">
          <div className={`h-10 w-20 rounded-xl ${block}`} />
          <div className={`h-10 w-20 rounded-xl ${block}`} />
        </div>
        <div className={`h-7 w-7 rounded ${block}`} />
      </div>
    </header>

    {/* mobile search + category chips */}
    <div aria-hidden="true" className="mx-auto max-w-7xl px-4 pt-3 md:hidden">
      <div className={`h-11 w-full rounded-xl ${block}`} />
      <div className="my-3 flex gap-2 overflow-hidden">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={`h-11 w-20 shrink-0 rounded-full ${block}`} />
        ))}
      </div>
    </div>
  </>
);

export default NavbarSkeleton;
