import { useState } from "react";
import { Link } from "react-router-dom";

const formatPrice = (n) => `₹${Number(n).toLocaleString("en-IN")}`;

const CartItemCard = ({ item, onUpdateQuantity, onRemove }) => {
  const [busy, setBusy] = useState(false);
  const { product, quantity } = item;
  const { _id, name, price, category, image, quantity: stock } = product;

  const overStock = quantity > stock; 
  const atMax = quantity >= stock;

  const run = async (fn) => {
    if (busy) return;
    setBusy(true);
    try {
      await fn();
    } finally {
      setBusy(false);
    }
  };

  return (
    <article
      aria-busy={busy}
      className={`flex gap-3 rounded-xl border border-gray-200 bg-white p-2 md:gap-4 md:p-3 ${
        busy ? "opacity-60" : ""
      }`}
    >
      <Link
        to={`/products/${_id}`}
        className="h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-gray-100 md:h-28 md:w-28"
      >
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs capitalize text-gray-500">{category}</p>
            <Link
              to={`/products/${_id}`}
              className="line-clamp-2 text-sm font-semibold text-gray-900 hover:underline md:text-base"
            >
              {name}
            </Link>
          </div>

          <button
            type="button"
            onClick={() => run(() => onRemove(_id))}
            disabled={busy}
            aria-label={`Remove ${name} from cart`}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 hover:text-red-700 md:h-9 md:w-9"
          >
            ✕
          </button>
        </div>

        <p className="mt-0.5 text-sm text-gray-600">
          {formatPrice(price)} each
        </p>

        {overStock && (
          <p role="alert" className="mt-1 text-xs text-red-700">
            Only {stock} left. Please reduce the quantity.
          </p>
        )}

        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <div className="flex items-center rounded-xl border border-gray-300">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => run(() => onUpdateQuantity(_id, quantity - 1))}
              disabled={busy || quantity <= 1}
              className="h-11 w-11 text-lg disabled:opacity-40 md:h-9 md:w-9"
            >
              −
            </button>
            <span className="w-8 text-center text-sm" aria-live="polite">
              {quantity}
            </span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => run(() => onUpdateQuantity(_id, quantity + 1))}
              disabled={busy || atMax}
              className="h-11 w-11 text-lg disabled:opacity-40 md:h-9 md:w-9"
            >
              +
            </button>
          </div>

          <p className="text-base font-bold text-gray-900 md:text-lg">
            {formatPrice(price * quantity)}
          </p>
        </div>
      </div>
    </article>
  );
};

export default CartItemCard;
