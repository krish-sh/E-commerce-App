import { Link, useSearchParams, useNavigate } from "react-router-dom";
import Searchfrom from "./Searchfrom.jsx";
import MobileMenu from "./MobileMenu.jsx";
import { useState } from "react";
import { useAuth } from "../Context/AuthContext.jsx";
import toast from "react-hot-toast";
import AddProduct from "../hooks/AddItems.jsx";

const categories = [
  { label: "All", value: "" },
  { label: "Shoes", value: "Footwear" },
  { label: "Electronics", value: "Electronics" },
  { label: "Bags", value: "Bags" },
  { label: "Watches", value: "Watches" },
  { label: "Clothing", value: "Fashion" },
  { label: "Accessories", value: "Accessories" },
  { label: "Books", value: "books" },
  { label: "Home Use", value: "Home" },
  { label: "Gaming", value: "Gaming" },
  { label: "Sports", value: "Sports" },
];

const BASE = "/admin";

const AdminNavbar = () => {
  const { user, logout, loading } = useAuth();
  const totalItems = 0;
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const active = params.get("category") || "";

  const [menuOpen, setMenuOpen] = useState(false);
  const [OpenAddItems, setOpenAddItems] = useState(false);

  const handleLogout = async () => {
    await logout();
    toast.success("Logged Out");
    navigate("/login");
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
        <nav
          className="mx-auto flex h-14 max-w-screen items-center justify-between
        md:justify-around px-4"
        >
          {/* button for the mobile responsive */}
          <button
            aria-label="Open Menu"
            className="h-11 w-11 text-2xl md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            ☰
          </button>

          {/* logo */}
          <Link to="/" className="text-xl font-bold text-black">
            One<span className="text-[#C2410C]">Pick</span>
          </Link>

          {/* dropdown box for desktop  */}
          <div className="hidden md:block">
            <select
              aria-label="Category"
              value={active}
              onChange={(e) =>
                navigate(
                  e.target.value ? `${BASE}?category=${e.target.value}` : BASE,
                )
              }
              className="h-10 rounded-xl border border-gray-300 bg-white px-3 text-sm"
            >
              <option value="" disabled>
                Category
              </option>
              {categories.map((c) => (
                <option key={c.label} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          {/* desktop search bar */}
          <Searchfrom
            basePath={BASE}
            className="hidden max-w-xl flex-1 md:block"
            inputClassName="h-11 w-full rounded-xl border border-gray-300 px-4"
          />
          {/* add button */}
          <button
            onClick={() => setOpenAddItems((prev) => !prev)}
            className="flex h-11 shrink-0 items-center gap-2 rounded-xl bg-[#C2410C] px-4 text-sm font-semibold text-white transition hover:bg-[#9A3412]"
          >
            {OpenAddItems ? "✕ Close" : "+ Add Item"}
          </button>

          {/* login and register */}
          <div className="hidden items-center gap-2 md:flex">
            {loading ? null : user ? (
              <>
                <span className="px-2 text-sm text-gray-700">
                  Hi, {user.name}
                </span>
                <button
                  onClick={handleLogout}
                  className="flex h-11 shrink-0 items-center gap-2 rounded-xl border border-gray-300 px-4 text-sm font-semibold text-gray-700 transition hover:border-[#C2410C] hover:bg-orange-50 hover:text-[#C2410C]"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-xl bg-[#C2410C] px-4 py-2 text-white transition hover:bg-[#9A3412]"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="rounded-xl px-4 py-2 transition hover:bg-gray-100"
                >
                  Register
                </Link>
              </>
            )}
          </div>
          {/* Orders button */}
          <div className="hidden items-center gap-2 md:flex">
            <Link
              to="/admin/orders"
              className="flex h-11 shrink-0 items-center gap-2 rounded-xl border border-gray-300 px-4 text-sm font-semibold text-gray-700 transition hover:border-[#C2410C] hover:bg-orange-50 hover:text-[#C2410C]"
            >
              <span>📦</span>
              Orders
            </Link>
          </div>
        </nav>
      </header>

      <MobileMenu
        basePath={BASE}
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        categories={categories}
        active={active}
      />

      {/* search bar for mobile and category */}
      <div className="md:hidden mx-auto max-w-screen px-4 pt-3">
        <Searchfrom
          basePath={BASE}
          inputClassName="h-11 w-full rounded-xl border border-gray-300 px-4"
        />

        {/* category for mobile */}
        <div className="my-3 flex gap-2 overflow-x-auto pb-1">
          {categories.map((c) => (
            <Link
              key={c.label}
              to={c.value ? `${BASE}?category=${c.value}` : BASE}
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

      {OpenAddItems && <AddProduct onClose={() => setOpenAddItems(false)} />}
    </>
  );
};

export default AdminNavbar;
