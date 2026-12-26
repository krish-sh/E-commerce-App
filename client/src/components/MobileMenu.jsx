import React, { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";
import toast from "react-hot-toast";

const MobileMenu = ({ open, onClose, categories, active }) => {
  const { pathname, search } = useLocation();
  const { user, logout, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    onClose();
  }, [pathname, search]);

  useEffect(() => {
    if (!open) return;

    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const handleLogout = async () => {
    await logout();
    toast.success("Logged Out");
    navigate("/login");
  };

  return (
    <div className="md:hidden">
      <div
        onClick={onClose}
        className={`fixed inset-0 z-[60] bg-black/40 transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        id="mobile-menu"
        aria-hidden={!open}
        className={`fixed inset-y-0 left-0 z-[60] flex w-72 max-w-[85%] flex-col overflow-y-auto bg-white shadow-xl transition-[transform,visibility] duration-300 ${
          open ? "visible translate-x-0" : "invisible -translate-x-full"
        }`}
      >
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-gray-200 px-4">
          <Link to="/" className="text-xl font-bold text-black">
            One<span className="text-[#C2410C]">Pick</span>
          </Link>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="h-11 w-11 text-2xl"
          >
            ✕
          </button>
        </div>

        <div className="flex gap-2 border-b border-gray-200 p-4">
          {loading ? null : user ? (
            <>
              <span className="px-2 text-sm text-gray-700">
                Hi, {user.name}
              </span>
              <button
                onClick={handleLogout}
                className="rounded-xl border border-gray-300 px-4 py-2 transition hover:bg-gray-100"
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

        <nav aria-label="Categories" className="p-2">
          <p className="px-2 pb-1 pt-2 text-xs font-semibold tracking-widest text-gray-500">
            SHOP
          </p>
          {categories.map((c) => (
            <Link
              key={c.label}
              to={c.value ? `/products?category=${c.value}` : "/products"}
              className={`flex min-h-11 items-center rounded-lg px-2 ${
                active === c.value
                  ? "bg-gray-100 font-semibold text-black"
                  : "text-gray-700"
              }`}
            >
              {c.label === "All" ? "All products" : c.label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto border-t border-gray-200 p-2">
          <Link
            to="/admin/orders"
            className={`flex min-h-11 items-center gap-3 rounded-lg px-3 font-medium transition ${
              pathname === "/admin/orders"
                ? "bg-orange-50 text-[#C2410C]"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            <span>📦</span>
            Orders
          </Link>
        </div>
      </aside>
    </div>
  );
};

export default MobileMenu;
