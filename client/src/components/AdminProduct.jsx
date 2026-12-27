import { useSearchParams } from "react-router-dom";
import api from "../api/axios";
import ProductCardSkeleton from "./ProductSkeleton.jsx";
import { useEffect, useLayoutEffect, useState, useCallback } from "react";
import { usePageLoading } from "../Context/PageLoadingContext.jsx";
import AdminProductCard from "./AdminProductCard.jsx";



const LIMIT = 12;
const AdminProducts = () => {
  const [params, setParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [totalPages, setTotalPages] = useState(1);

  const search = params.get("search") || "";
  const category = params.get("category") || "";
  const page = Math.max(parseInt(params.get("page")) || 1, 1);
  const { setPageLoading } = usePageLoading();

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/api/products", {
        params: { search, category, page, limit: LIMIT },
      });

      setProducts(res.data.products);
      setTotal(res.data.total);
      setTotalPages(res.data.totalPages);
    } catch (error) {
      setError(error.response?.data?.message || "Could not load products");
    } finally {
      setLoading(false);
      setPageLoading(false);
    }
  }, [search, category, page, setPageLoading]);

  const editing = async (_id, updateData) => {
    let cancelled = false;
    setLoading(true);
    setError("");
    try {
      const res = await api.patch(`/admin/updateProduct/${_id}`, updateData);
      if (!cancelled) {
        setProducts((prev) =>
          prev.map((products) =>
            products._id === _id ? { ...products, ...updateData } : products,
          ),
        );
      }
    } catch (error) {
      setError(error.response?.data?.message || "Product cannot be edited");
    } finally {
      if (!cancelled) setLoading(false);
    }
  };

  const deleting = async (_id) => {
    let cancelled = false;
    setLoading(true);
    setError("");
    try {
      const res = await api.delete(`/admin/deleteProduct/${_id}`);
      if (!cancelled) {
        setProducts((prev) => {
          prev.filter((products) => products._id !== _id);
        });

        setTotal((prev) => prev - 1);

        const newTotalPages = Math.max(1, Math.ceil((total - 1) / LIMIT));

        setTotalPages(newTotalPages);

        if (products.length === 1 && page > 1) {
          const next = new URLSearchParams(params);
          next.set("page", String(page - 1));
          setParams(next);
        }
        await fetchProducts();
      }
    } catch (error) {
      setError(error.response?.data?.message || "Product cannot be deleted");
    } finally {
      if (!cancelled) setLoading(false);
    }
  };

  useLayoutEffect(() => {
    setPageLoading(true);
    return () => setPageLoading(false);
  }, []);

  const goToPage = (newPage) => {
    const next = new URLSearchParams(params);
    next.set("page", newPage);
    setParams(next);
    window.scroll({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    fetchProducts();

    const handleProductAdded = () => {
      fetchProducts();
    };

    window.addEventListener("products-updated", handleProductAdded);

    return () => {
      window.removeEventListener("products-updated", handleProductAdded);
    };
  }, [fetchProducts]);

  if (error) return <p className="p-4 text-red-700">{error}</p>;

  return (
    <div className="mx-auto max-w-7xl px-4 py-4">
      {search && !loading && (
        <p className="pb-3 text-sm text-gray-600">
          {total} results for "{search}"
        </p>
      )}

      {!loading && products.length === 0 ? (
        <p className="py-10 text-center">No products found.</p>
      ) : (
        <div
          aria-busy={loading}
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 md:gap-4 lg:grid-cols-5 xl:grid-cols-6"
        >
          {loading
            ? Array.from({ length: LIMIT }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))
            : products.map((p) => (
                <AdminProductCard
                  key={p._id}
                  product={p}
                  onDeleteProduct={deleting}
                  onEditProduct={editing}
                />
              ))}
        </div>
      )}
      {totalPages > 1 && (
        <nav
          aria-label="Pagination"
          className="mt-6 flex items-center justify-center gap-3 pb-6"
        >
          <button
            onClick={() => goToPage(page - 1)}
            disabled={page <= 1}
            className="h-11 rounded-xl border border-gray-300 px-4 text-sm disabled:cursor-not-allowed disabled:opacity-40 md:h-10"
          >
            Prev
          </button>

          <span className="text-sm text-gray-700">
            Page {page} of {totalPages}
          </span>

          <button
            onClick={() => goToPage(page + 1)}
            disabled={page >= totalPages}
            className="h-11 rounded-xl border border-gray-300 px-4 text-sm disabled:cursor-not-allowed disabled:opacity-40 md:h-10"
          >
            Next
          </button>
        </nav>
      )}
    </div>
  );
};

export default AdminProducts;
