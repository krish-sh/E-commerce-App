import { Link, useParams } from "react-router-dom";
import AddToCart from "../hooks/AddToCart";
import { useState, useEffect } from "react";
import api from "../api/axios";

const formatPrice = (n) => `₹${Number(n).toLocaleString("en-IN")}`;
const pulse = "bg-gray-200 motion-safe:animate-pulse";

const ProductDetails = () => {
  const { id } = useParams();
  const addToCart = AddToCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const fetchProduct = async () => {
      setLoading(true);
      setError("");
      setQty(1);
      try {
        console.log("fetch start");

        const res = await api.get(`/api/products/${id}`);
        console.log("fetch done");
        if (!cancelled) setProduct(res.data.product);
      } catch (err) {
        if (!cancelled) {
          setError(err.response?.data?.message || "Could not load product");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchProduct();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleAdd = async () => {
    if (adding) return;
    setAdding(true);
    try {
      await addToCart(product._id, qty);
    } finally {
      setAdding(false);
    }
  };

  const backLink = (
    <Link
      to="/products"
      className="mb-4 inline-block text-sm text-gray-600 hover:text-black"
    >
      ← Back to products
    </Link>
  );

  if (loading) {
    return (
      <div aria-hidden="true" className="mx-auto max-w-5xl px-4 py-4">
        <div className={`mb-4 h-4 w-32 rounded ${pulse}`} />
        <div className="grid gap-6 md:grid-cols-2 md:gap-10">
          <div className={`aspect-square w-full rounded-xl ${pulse}`} />
          <div className="space-y-3">
            <div className={`h-4 w-20 rounded ${pulse}`} />
            <div className={`h-8 w-3/4 rounded ${pulse}`} />
            <div className={`h-7 w-1/4 rounded ${pulse}`} />
            <div className={`h-24 w-full rounded ${pulse}`} />
            <div className={`h-12 w-full rounded-xl ${pulse}`} />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-4">
        {backLink}
        <p className="text-red-700">{error}</p>
      </div>
    );
  }

  const { name, description, price, category, quantity, image } = product;
  const outOfStock = quantity <= 0;

  return (
    <div className="mx-auto max-w-5xl px-4 py-4">
      {backLink}

      <div className="grid gap-6 md:grid-cols-2 md:gap-10">
        <div className="aspect-square overflow-hidden rounded-xl bg-gray-100">
          <img
            src={image}
            alt={name}
            className={`h-full w-full object-cover ${outOfStock ? "opacity-50" : ""}`}
          />
        </div>

        <div>
          <p className="text-sm capitalize text-gray-500">{category}</p>
          <h1 className="mt-1 text-2xl font-bold text-gray-900 md:text-3xl">
            {name}
          </h1>
          <p className="mt-3 text-2xl font-bold text-gray-900">
            {formatPrice(price)}
          </p>

          <p
            className={`mt-2 text-sm ${outOfStock ? "text-red-700" : quantity <= 5 ? "text-[#C2410C]" : "text-green-700"}`}
          >
            {outOfStock
              ? "Out of stock"
              : quantity <= 5
                ? `Only ${quantity} left`
                : "In stock"}
          </p>

          <p className="mt-4 leading-relaxed text-gray-700">{description}</p>

          {!outOfStock && (
            <div className="mt-6 flex items-center gap-3">
              <span className="text-sm font-medium">Quantity</span>
              <div className="flex items-center rounded-xl border border-gray-300">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQty((q) => Math.max(q - 1, 1))}
                  disabled={qty <= 1}
                  className="h-11 w-11 text-lg disabled:opacity-40"
                >
                  −
                </button>
                <span className="w-10 text-center" aria-live="polite">
                  {qty}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQty((q) => Math.min(q + 1, quantity))}
                  disabled={qty >= quantity}
                  className="h-11 w-11 text-lg disabled:opacity-40"
                >
                  +
                </button>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={handleAdd}
            disabled={outOfStock || adding}
            className="mt-6 h-12 w-full rounded-xl bg-[#C2410C] font-semibold text-white transition hover:bg-[#9A3412] active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-500 md:max-w-xs"
          >
            {outOfStock ? "Unavailable" : adding ? "Adding..." : "Add to cart"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
