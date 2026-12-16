import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/axios";
import OrderCardSkeleton from "./OrderSkeloton";
import { Link } from "react-router-dom";

const formatPrice = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

const formatDate = (d) =>
  d
    ? new Date(d).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";

const statusStyle = {
  pending: "bg-amber-100 text-amber-800",
  processing: "bg-blue-100 text-blue-800",
  shipped: "bg-blue-100 text-blue-800",
  delivered: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
};

const normalizeOrders = (data) =>
  (data.history || []).map((o) => {
    const items = (o.items || []).map((i) => {
      const p =
        i.productId && typeof i.productId === "object" ? i.productId : null;
      return {
        key: i._id || p?._id || String(i.productId),
        name: p?.name ?? i.name ?? "Product no longer available",
        image: p?.image ?? i.image,
        price: i.price ?? p?.price ?? 0, // the price saved on the order wins
        quantity: i.quantity ?? 1,
      };
    });

    const total =
      o.total ??
      o.totalAmount ??
      o.totalPrice ??
      items.reduce((s, i) => s + i.price * i.quantity, 0);

    return { ...o, items, total };
  });

const Orders = () => {
  const [orders, setOrders] = useState({ items: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    const fetchOrders = async () => {
      try {
        const res = await api.get("api/order/history");
        if (!cancelled) setOrders(normalizeOrders(res.data));
      } catch (error) {
        if (!cancelled)
          setError(error.response?.data?.message || "Order not fetched");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchOrders();
    return () => {
      cancelled = true;
    };
  }, []);

  if (error) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-6">
        <p role="alert" className="text-red-700">
          {error}
        </p>
      </div>
    );
  }

  const backlink = (
    <Link
      to="/products"
      className="mb-4 inline-block text-sm text-gray-600 hover:text-black"
    >
      ← Back to products
    </Link>
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-4 md:py-6">
      {backlink}
      <h1 className="mb-4 text-2xl font-bold text-gray-900">My orders</h1>

      {!loading && orders.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white px-4 py-12 text-center">
          <p className="text-lg font-semibold">No orders yet</p>
          <p className="mt-1 text-gray-600">
            When you place an order, it will show up here.
          </p>
          <Link
            to="/products"
            className="mt-5 inline-flex h-11 items-center rounded-xl bg-[#C2410C] px-6 font-semibold text-white transition hover:bg-[#9A3412]"
          >
            Start shopping
          </Link>
        </div>
      ) : (
        <div aria-busy={loading} className="space-y-4">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
                <OrderCardSkeleton key={i} />
              ))
            : orders.map((order) => {
                const status = (order.status || "pending").toLowerCase();
                return (
                  <article
                    key={order._id}
                    className="overflow-hidden rounded-xl border border-gray-200 bg-white"
                  >
                    {/* header */}
                    <div className="flex items-start justify-between gap-3 border-b border-gray-200 p-3 md:items-center md:p-4">
                      <div>
                        <p className="font-semibold text-gray-900">
                          Order #{String(order._id).slice(-6).toUpperCase()}
                        </p>
                        <p className="text-sm text-gray-500">
                          Placed on {formatDate(order.createdAt)}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium capitalize ${
                          statusStyle[status] || "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {status}
                      </span>
                    </div>

                    {/* items */}
                    <ul className="divide-y divide-gray-100 px-3 md:px-4">
                      {order.items.map((item) => (
                        <li key={item.key} className="flex gap-3 py-3">
                          <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-gray-100 md:h-20 md:w-20">
                            {item.image && (
                              <img
                                src={item.image}
                                alt={item.name}
                                loading="lazy"
                                className="h-full w-full object-cover"
                              />
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="line-clamp-2 text-sm font-medium text-gray-900 md:text-base">
                              {item.name}
                            </p>
                            <p className="mt-0.5 text-sm text-gray-500">
                              {formatPrice(item.price)} × {item.quantity}
                            </p>
                          </div>
                          <p className="shrink-0 text-sm font-semibold text-gray-900 md:text-base">
                            {formatPrice(item.price * item.quantity)}
                          </p>
                        </li>
                      ))}
                    </ul>

                    {/* footer */}
                    <div className="flex items-center justify-between border-t border-gray-200 bg-gray-50 p-3 md:p-4">
                      <span className="text-sm text-gray-600">Order total</span>
                      <span className="text-base font-bold text-gray-900 md:text-lg">
                        {formatPrice(order.total)}
                      </span>
                    </div>
                  </article>
                );
              })}
        </div>
      )}
    </div>
  );
};

export default Orders;
