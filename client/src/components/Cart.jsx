import { useEffect, useState } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import CartItemCard from "./CartItemCard";
import CartItemSkeleton from "./CartSkeleton";
import { useCart } from "../Context/CartContext";

const formatPrice = (n) => `₹${Number(n).toLocaleString("en-IN")}`;
const pulse = "bg-gray-200 motion-safe:animate-pulse";

const normalizeCart = (data) => {
  const items = (data.items || []).filter(
    (i) => i.product && typeof i.product === "object",
  );
  const total = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  return { items, total, totalItems };
};

const Cart = () => {
  const [cart, setCart] = useState({ items: [], total: 0, totalItems: 0 });
  const [placing, setPlacing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { syncCart } = useCart();

  const handleCheckout = async () => {
    if (placing || hasStockProblem) return;
    setPlacing(true);
    try {
      const res = await api.post("/api/order/place");
      setCart({ items: [], total: 0, totalItems: 0 });
      syncCart({ items: [] });
      toast.success("Order Placed");
      navigate("/orders");
    } catch (error) {
      setError(error || "Order is not placed");
    } finally {
      setPlacing(false);
    }
  };

  useEffect(() => {
    let cancelled = false;

    const fetchCart = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await api.get("/api/cart");
        if (!cancelled)
          setCart(
            normalizeCart({
              items: res.data.items || [],
              total: res.data.total || 0,
              totalItems: res.data.totalItems || 0,
            }),
          );
      } catch (err) {
        if (!cancelled) {
          setError(err.response?.data?.message || "Could not load Cart");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchCart();
    return () => {
      cancelled = true;
    };
  }, []);

  const updateQuantity = async (productId, quantity) => {
    try {
      const res = await api.patch("/api/cart/update-quantity", {
        productId,
        quantity,
      });
      setCart(
        normalizeCart({
          items: res.data.items,
          total: res.data.total,
          totalItems: res.data.totalItems,
        }),
      );
      syncCart(res.data);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update cart");
    }
  };

  const removeItem = async (id) => {
    try {
      const res = await api.delete(`/api/cart/delete-product/${id}`);
      setCart(
        normalizeCart({
          items: res.data.items,
          total: res.data.total,
          totalItems: res.data.totalItems,
        }),
      );
      syncCart(res.data);
      toast.success("Item removed");
    } catch (err) {
      console.error(err.response?.data?.message || "Could not remove item");
    }
  };

  if (error) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-6">
        <p className="text-red-700">{error}</p>
      </div>
    );
  }

  const hasStockProblem = cart.items.some(
    (i) => i.quantity > i.product.quantity,
  );

  const backlink = (
    <Link
      to="/products"
      className="mb-4 inline-block text-sm text-gray-600 hover:text-black"
    >
      ← Back to products
    </Link>
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-4 md:py-6">
      {backlink}
      <h1 className="mb-4 text-2xl font-bold text-gray-900">
        Your cart
        {!loading && cart.totalItems > 0 && (
          <span className="ml-2 text-base font-normal text-gray-500">
            ({cart.totalItems} {cart.totalItems === 1 ? "item" : "items"})
          </span>
        )}
      </h1>

      {/* empty cart */}
      {!loading && cart.items.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white px-4 py-12 text-center">
          <p className="text-lg font-semibold">Your cart is empty</p>
          <p className="mt-1 text-gray-600">
            Add something you like and it will show up here.
          </p>
          <Link
            to="/products"
            className="mt-5 inline-flex h-11 items-center rounded-xl bg-[#C2410C] px-6 font-semibold text-white transition hover:bg-[#9A3412]"
          >
            Browse products
          </Link>
          <div>
            <Link
              to="/orders"
              className="mt-5 inline-flex h-11 items-center rounded-xl bg-[#C2410C] px-6 font-semibold text-white transition hover:bg-[#9A3412]"
            >
              My orders
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-[1fr_320px] lg:items-start lg:gap-6">
          {/* items */}
          <div aria-busy={loading} className="space-y-3">
            {loading
              ? Array.from({ length: 3 }).map((_, i) => (
                  <CartItemSkeleton key={i} />
                ))
              : cart.items.map((item) => (
                  <CartItemCard
                    key={item.product._id}
                    item={item}
                    onUpdateQuantity={updateQuantity}
                    onRemove={removeItem}
                  />
                ))}
          </div>

          {/* order summary: below the list on phones, a sticky side panel on large screens */}
          <aside className="rounded-xl border border-gray-200 bg-white p-4 lg:sticky lg:top-20">
            <h2 className="text-lg font-semibold">Order summary</h2>

            {loading ? (
              <div aria-hidden="true" className="mt-4 space-y-3">
                <div className={`h-4 w-full rounded ${pulse}`} />
                <div className={`h-4 w-2/3 rounded ${pulse}`} />
                <div className={`h-6 w-1/2 rounded ${pulse}`} />
                <div className={`h-12 w-full rounded-xl ${pulse}`} />
              </div>
            ) : (
              <>
                <dl className="mt-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-gray-600">Items ({cart.totalItems})</dt>
                    <dd>{formatPrice(cart.total)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-600">Shipping</dt>
                    <dd className="text-gray-600">Calculated at checkout</dd>
                  </div>
                  <div className="flex justify-between border-t border-gray-200 pt-3 text-base font-bold">
                    <dt>Total</dt>
                    <dd>{formatPrice(cart.total)}</dd>
                  </div>
                </dl>

                {hasStockProblem && (
                  <p role="alert" className="mt-3 text-xs text-red-700">
                    Some items have less stock than your quantity. Reduce them
                    to continue.
                  </p>
                )}

                <button
                  type="button"
                  disabled={hasStockProblem}
                  onClick={handleCheckout}
                  className="mt-4 h-12 w-full rounded-xl bg-[#C2410C] font-semibold text-white transition hover:bg-[#9A3412] active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-500"
                >
                  Checkout
                </button>

                <Link
                  to="/products"
                  className="mt-3 block text-center text-sm text-gray-600 hover:text-black"
                >
                  Continue shopping
                </Link>
                <Link
                  to="/orders"
                  className="mt-3 block text-center text-sm text-gray-600 hover:text-black"
                >
                  My orders
                </Link>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  );
};

export default Cart;
