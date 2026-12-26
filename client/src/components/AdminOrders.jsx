import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/axios";

const STATUSES = ["pending", "confirmed", "shipped", "delivered", "cancelled"];

const NEXT = {
  pending: ["confirmed", "cancelled"],
  confirmed: ["shipped", "cancelled"],
  shipped: ["delivered"],
  delivered: [],
  cancelled: [],
};

const TABS = ["all", ...STATUSES];

const BADGE = {
  pending: "bg-amber-100 text-amber-800",
  confirmed: "bg-blue-100 text-blue-800",
  shipped: "bg-indigo-100 text-indigo-800",
  delivered: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
};

const LIMIT = 10;

const formatPrice = (value) => `₹${Number(value || 0).toLocaleString("en-IN")}`;

const formatDate = (date) =>
  date
    ? new Date(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "—";

const shortId = (id) => String(id).slice(-6).toUpperCase();

const getProduct = (item) =>
  typeof item.productId === "object" && item.productId !== null
    ? item.productId
    : null;

const getProductName = (item) => {
  const product = getProduct(item);
  return product?.name || item.name || "Product unavailable";
};

const getProductImage = (item) => {
  const product = getProduct(item);
  return product?.image || item.image || "";
};

const getProductCategory = (item) => {
  const product = getProduct(item);
  return product?.category || item.category || "";
};

const getItemPrice = (item) => {
  const product = getProduct(item);
  return item.price ?? product?.price ?? 0;
};

const itemCount = (order) =>
  (order.items || []).reduce(
    (total, item) => total + Number(item.quantity || 0),
    0,
  );

const orderTotal = (order) =>
  order.totalAmount ??
  order.total ??
  (order.items || []).reduce(
    (total, item) =>
      total + Number(getItemPrice(item)) * Number(item.quantity || 0),
    0,
  );

// Reusable product details
const OrderItems = ({ items = [] }) => {
  if (!items.length) {
    return (
      <p className="text-sm text-gray-500">No product details available.</p>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const image = getProductImage(item);

        return (
          <div
            key={item._id || `${item.productId?._id || "item"}-${index}`}
            className="flex min-w-0 items-center gap-3"
          >
            {image ? (
              <img
                src={image}
                alt={getProductName(item)}
                className="h-14 w-14 shrink-0 rounded-lg border border-gray-200 bg-gray-50 object-cover"
                loading="lazy"
              />
            ) : (
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-gray-100 text-xs text-gray-400">
                No image
              </div>
            )}

            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-gray-900">
                {getProductName(item)}
              </p>

              {getProductCategory(item) && (
                <p className="text-xs text-gray-500">
                  Category: {getProductCategory(item)}
                </p>
              )}

              <p className="text-xs text-gray-600">
                Qty: {item.quantity || 0} × {formatPrice(getItemPrice(item))}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const StatusControl = ({ order, saving, onChange }) => {
  const current = order.status || "pending";
  const options = [current, ...(NEXT[current] || [])];

  if (options.length === 1) {
    return (
      <span
        className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
          BADGE[current] || "bg-gray-100 text-gray-700"
        }`}
      >
        {current}
      </span>
    );
  }

  return (
    <select
      aria-label={`Status of order ${shortId(order._id)}`}
      value={current}
      disabled={saving}
      onChange={(e) => onChange(order, e.target.value)}
      className="h-10 rounded-lg border border-gray-300 bg-white px-3 text-sm capitalize outline-none focus:border-orange-600 disabled:opacity-50"
    >
      {options.map((status) => (
        <option key={status} value={status}>
          {status}
        </option>
      ))}
    </select>
  );
};

const AdminOrders = () => {
  const [params, setParams] = useSearchParams();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [totalPages, setTotalPages] = useState(1);
  const [savingId, setSavingId] = useState("");

  const status = params.get("status") || "";
  const page = Math.max(Number(params.get("page")) || 1, 1);

  useEffect(() => {
    let cancelled = false;

    const fetchOrders = async () => {
      setLoading(true);
      setError("");

      try {
        const res = await api.get("/api/order/admin/allOrders", {
          params: {
            status,
            page,
            limit: LIMIT,
          },
        });

        if (!cancelled) {
          setOrders(res.data.orders || []);
          setTotalPages(res.data.totalPages || 1);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.response?.data?.message || "Could not load orders");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchOrders();

    return () => {
      cancelled = true;
    };
  }, [status, page]);

  const setTab = (tab) => {
    const next = new URLSearchParams();

    if (tab !== "all") {
      next.set("status", tab);
    }

    setParams(next);
  };

  const goToPage = (nextPage) => {
    const next = new URLSearchParams(params);
    next.set("page", String(nextPage));
    setParams(next);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const changeStatus = async (order, nextStatus) => {
    if (nextStatus === "cancelled") {
      const confirmed = window.confirm(
        "Are you sure you want to cancel this order?",
      );

      if (!confirmed) return;
    }

    setSavingId(order._id);

    try {
      const res = await api.patch(`/api/order/admin/${order._id}`, {
        status: nextStatus,
      });

      const updatedOrder = res.data.order;

      if (!updatedOrder) {
        throw new Error("Updated order was not returned by the server");
      }

      setOrders((previous) =>
        status && updatedOrder.status !== status
          ? previous.filter((item) => item._id !== order._id)
          : previous.map((item) =>
              item._id === order._id ? updatedOrder : item,
            ),
      );

      toast.success(res.data.message || `Order marked ${nextStatus}`);
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          err.message ||
          "Could not update order status",
      );
    } finally {
      setSavingId("");
    }
  };

  const backlink = (
    <Link
      to="/admin"
      className="mb-4 inline-block text-sm text-gray-600 hover:text-orange-700"
    >
      ← Back to products
    </Link>
  );

  return (
    <main className="mx-auto max-w-7xl px-4 py-5 md:px-6 md:py-7">
      {backlink}

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage customer orders and update their status.
          </p>
        </div>
      </div>

      {/* Status filters */}
      <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
        {TABS.map((tab) => {
          const active = (status || "all") === tab;

          return (
            <button
              key={tab}
              type="button"
              onClick={() => setTab(tab)}
              aria-pressed={active}
              className={`h-10 shrink-0 rounded-full border px-4 text-sm font-medium capitalize transition ${
                active
                  ? "border-orange-700 bg-orange-700 text-white"
                  : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Error */}
      {error && !loading && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
          <button
            type="button"
            onClick={() => setParams(new URLSearchParams(params))}
            className="ml-3 font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* Loading */}
      {loading ? (
        <div className="space-y-3" aria-busy="true">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="h-28 animate-pulse rounded-xl bg-gray-200"
            />
          ))}
        </div>
      ) : !error && orders.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white py-14 text-center">
          <p className="font-semibold text-gray-800">No orders found</p>
          <p className="mt-1 text-sm text-gray-500">
            Orders matching this filter will appear here.
          </p>
        </div>
      ) : !error ? (
        <>
          {/* Mobile order cards */}
          <div className="space-y-4 md:hidden">
            {orders.map((order) => (
              <article
                key={order._id}
                className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-bold text-gray-900">
                      #{shortId(order._id)}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {formatDate(order.createdAt)}
                    </p>
                  </div>

                  <p className="font-bold text-gray-900">
                    {formatPrice(orderTotal(order))}
                  </p>
                </div>

                <div className="my-3 border-t border-gray-100" />

                <div className="mb-3">
                  <p className="text-sm font-semibold text-gray-800">
                    {order.user?.name || "Deleted user"}
                  </p>
                  {order.user?.email && (
                    <p className="text-xs text-gray-500">{order.user.email}</p>
                  )}
                  <p className="mt-1 text-xs text-gray-500">
                    {itemCount(order)} items
                  </p>
                </div>

                <OrderItems items={order.items} />

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-gray-100 pt-3">
                  <span className="text-sm font-medium text-gray-600">
                    Update status
                  </span>

                  <StatusControl
                    order={order}
                    saving={savingId === order._id}
                    onChange={changeStatus}
                  />
                </div>
              </article>
            ))}
          </div>

          {/* Desktop order table */}
          <div className="hidden overflow-x-auto rounded-xl border border-gray-200 bg-white md:block">
            <table className="w-full min-w-[950px] text-left text-sm">
              <thead className="border-b border-gray-200 bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-4 py-4 font-semibold">Order</th>
                  <th className="px-4 py-4 font-semibold">Customer</th>
                  <th className="px-4 py-4 font-semibold">Date</th>
                  <th className="min-w-[280px] px-4 py-4 font-semibold">
                    Products
                  </th>
                  <th className="px-4 py-4 font-semibold">Total</th>
                  <th className="px-4 py-4 font-semibold">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {orders.map((order) => (
                  <tr key={order._id} className="align-top hover:bg-gray-50">
                    <td className="px-4 py-4 font-semibold text-gray-900">
                      #{shortId(order._id)}
                    </td>

                    <td className="px-4 py-4">
                      <p className="font-medium text-gray-900">
                        {order.user?.name || "Deleted user"}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {order.user?.email || ""}
                      </p>
                    </td>

                    <td className="px-4 py-4 text-gray-600">
                      {formatDate(order.createdAt)}
                    </td>

                    <td className="px-4 py-4">
                      <OrderItems items={order.items} />
                    </td>

                    <td className="px-4 py-4 font-semibold text-gray-900">
                      {formatPrice(orderTotal(order))}
                    </td>

                    <td className="px-4 py-4">
                      <StatusControl
                        order={order}
                        saving={savingId === order._id}
                        onChange={changeStatus}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : null}

      {/* Pagination */}
      {!loading && !error && totalPages > 1 && (
        <nav
          aria-label="Order pagination"
          className="mt-6 flex items-center justify-center gap-4 pb-6"
        >
          <button
            type="button"
            onClick={() => goToPage(page - 1)}
            disabled={page <= 1}
            className="h-10 rounded-lg border border-gray-300 px-4 text-sm disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>

          <span className="text-sm text-gray-700">
            Page {page} of {totalPages}
          </span>

          <button
            type="button"
            onClick={() => goToPage(page + 1)}
            disabled={page >= totalPages}
            className="h-10 rounded-lg border border-gray-300 px-4 text-sm disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </nav>
      )}
    </main>
  );
};

export default AdminOrders;
