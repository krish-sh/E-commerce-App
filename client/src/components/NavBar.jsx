import { Link, useSearchParams } from "react-router-dom";
import cartIcon from "../assets/online-shopping.png";

const categories = [
  { label: "All", value: "" },
  { label: "Shoes", value: "shoes" },
  { label: "Electronics", value: "electronics" },
  { label: "Clothing", value: "clothing" },
  { label: "Books", value: "books" },
];

const NavBar = () => {
  const totalItems = 0; 
  const [params] = useSearchParams();
  const active = params.get("category") || "";

  return (
    <>
    
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
        <nav className="mx-auto flex h-14 max-w-screen items-center justify-between px-4">
          <button aria-label="Menu" className="h-11 w-11 text-2xl md:hidden">
            ☰
          </button>

          <Link to="/" className="text-xl font-bold text-black">
            One<span className="text-[#C2410C]">Pick</span>
          </Link>

          <Link
            to="/cart"
            aria-label="Cart"
            className="relative flex h-11 w-11 items-center justify-center"
          >
            <img src={cartIcon} alt="" className="h-7 w-7" />
            {totalItems > 0 && (
              <span className="absolute right-0 top-1 flex h-18px min-w-18px items-center justify-center rounded-full bg-[#C2410C] px-1 text-[11px] font-semibold text-white">
                {totalItems > 99 ? "99+" : totalItems}
              </span>
            )}
          </Link>
        </nav>
      </header>

      
      <div className="mx-auto max-w-screen px-4 pt-3">
        <form role="search">
          <input
            type="search"
            aria-label="Search products"
            placeholder="Search products"
            className="h-11 w-full rounded-xl border border-gray-300 px-4"
          />
        </form>

        <div className="my-3 flex gap-2 overflow-x-auto pb-1">
          {categories.map((c) => (
            <Link
              key={c.label}
              to={c.value ? `/products?category=${c.value}` : "/products"}
              className={`flex h-11 shrink-0 items-center rounded-full border px-4 text-sm ${
                active === c.value
                  ? "border-black bg-black text-white"
                  : "border-gray-300 text-black"
              }`}
            >
              {c.label}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

export default NavBar;
