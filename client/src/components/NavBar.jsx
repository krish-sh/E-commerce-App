import { Link } from "react-router-dom";
import cartIcon from "../assets/online-shopping.png";

const NavBar = () => {
  const totalItems = 0;
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <nav className="mx-auto flex h-14 items-center justify-between px-4">
        <button className="text-2xl md:hidden">☰</button>

        <Link to="/" className="text-xl font-bold text-black">
          One<span className="text-[#C2410C]">Pick</span>
        </Link>

        <div className="relative cursor-pointer">
          <img src={cartIcon} alt="Cart" className="h-7 w-7" />
          {totalItems > 0 && (
            <span className="absolute right-0 top-1 flex h-18px min-w-18px items-center justify-center rounded-full bg-[#C2410C] px-1 text-[11px] font-semibold text-white">
              {totalItems > 99 ? "99+" : totalItems}
            </span>
          )}
        </div>
      </nav>
    </header>
  );
};

export default NavBar;
