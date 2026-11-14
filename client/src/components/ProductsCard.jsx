import { useState } from "react";
import { Link } from "react-router-dom";

const formatPrice = (n) => `₹${Number(n).toLocaleString("en-IN")}`;
const ProductsCard = ({ product, onAddToCart }) => {
  const [adding, setAdding] = useState(false);
  const { _id, name, price, category, quantity, image } = product;

  const outOfStock = quantity <= 0;
  const lowStock = quantity > 0 && quantity <= 5;

  const handleAdd = async () => {
    if (!onAddToCart || adding) return;
    setAdding(true);
    try {
      await onAddToCart(_id);
    } catch (error) {
      setAdding(false);
    }
  };

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white md:rounded-lg md:transition md:hover:shadow-md">
      <Link to={`/products/${_id}`} className="group block">
        {/* square on mobile, a shorter 4:3 image on desktop */}
        <div className="relative aspect-square overflow-hidden bg-gray-100 md:aspect-[4/3]">
          <img
            src={image}
            alt={name}
            loading="lazy"
            className={`h-full w-full object-cover md:transition md:duration-300 md:group-hover:scale-105 ${
              outOfStock ? "opacity-50" : ""
            }`}
          />
          {outOfStock && (
            <span className="absolute left-2 top-2 rounded-full bg-black px-2 py-1 text-xs font-medium text-white md:px-1.5 md:py-0.5 md:text-[11px]">
              Out of stock
            </span>
          )}
        </div>

        <div className="p-2 md:p-2.5">
          <p className="text-xs capitalize text-gray-500">{category}</p>
          <h3 className="mt-0.5 line-clamp-2 min-h-10 text-sm font-semibold text-gray-900">
            {name}
          </h3>
          <p className="mt-1 text-base font-bold text-gray-900 md:text-[15px]">
            {formatPrice(price)}
          </p>
          {lowStock && (
            <p className="mt-0.5 text-xs text-[#C2410C]">
              Only {quantity} left
            </p>
          )}
        </div>
      </Link>

      <div className="mt-auto p-2 pt-0 md:p-2.5 md:pt-0">
        <button
          type="button"
          onClick={handleAdd}
          disabled={outOfStock || adding}
          className="h-11 w-full rounded-xl bg-[#C2410C] text-sm font-semibold text-white transition hover:bg-[#9A3412] active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-500 md:h-9 md:rounded-lg"
        >
          {outOfStock ? "Unavailable" : adding ? "Adding..." : "Add to cart"}
        </button>
      </div>
    </article>
  );
};

export default ProductsCard;
