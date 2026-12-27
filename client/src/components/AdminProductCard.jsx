import { useState } from "react";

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

const formatPrice = (n) => `₹${Number(n).toLocaleString("en-IN")}`;
const AdminProductCard = ({ product, onEditProduct, onDeleteProduct }) => {
  const { _id, name, price, category, quantity, image } = product;

  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [editData, setEditData] = useState({
    name: product.name,
    price: product.price,
    category: product.category,
    quantity: product.quantity,
  });

  const handleEditChange = (e) => {
    e.preventDefault();
    const { name, value } = e.target;

    setEditData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleEdit = async () => {
    if (!onEditProduct || editing) return;
    setEditing(true);
    try {
      await onEditProduct(_id, {
        ...editData,
        price: Number(editData.price),
        quantity: Number(editData.quantity),
      });

      setOpenEdit(false);
    } catch (error) {
      setEditing(false);
    }
  };

  const handleDelete = async () => {
    if (!onDeleteProduct || deleting) return;
    setDeleting(true);
    try {
      await onDeleteProduct(_id);
    } catch (error) {
      setDeleting(false);
    }
  };

  return (
    <div>
      <article className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white md:rounded-lg md:transition md:hover:shadow-md">
        <div className="group block">
          <div className="relative aspect-square overflow-hidden bg-gray-100 md:aspect-[4/3]">
            <img
              src={image}
              alt={name}
              loading="lazy"
              className={`h-full w-full object-cover md:transition md:duration-300 md:group-hover:scale-105`}
            />
          </div>

          <div className="p-2 md:p-2.5">
            <p className="text-xs capitalize text-gray-500">{category}</p>
            <h3 className="mt-0.5 line-clamp-2 min-h-10 text-sm font-semibold text-gray-900">
              {name}
            </h3>
            <p className="mt-1 text-base font-bold text-gray-900 md:text-[15px]">
              {formatPrice(price)}
            </p>
          </div>
        </div>
        <div className=" mt-auto p-2 pt-0 md:p-2.5 md:pt-0">
          <button
            className="h-11 w-full rounded-xl bg-[#C2410C] text-sm font-semibold text-white transition hover:bg-[#9A3412] active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-500 md:h-9 md:rounded-lg"
            onClick={() => setOpenEdit((prev) => !prev)}
          >
            Edit
          </button>
        </div>
        <div className="mt-auto p-2 pt-0 md:p-2.5 md:pt-0">
          <button
            className="h-11 w-full rounded-xl bg-red-700 text-sm font-semibold text-white transition hover:bg-red-600 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-500 md:h-9 md:rounded-lg"
            onClick={() => setOpenDelete((prev) => !prev)}
          >
            Delete
          </button>
        </div>
      </article>

      {openDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-100">
                <span className="text-2xl text-red-600">!</span>
              </div>
            </div>

            <h2 className="text-center text-lg font-bold text-gray-900">
              Delete Product?
            </h2>

            <p className="mt-2 text-center text-sm text-gray-500">
              Are you sure you want to delete <strong>{name}</strong>? This
              action cannot be undone.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setOpenDelete(false)}
                className="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
              >
                Close
              </button>

              <button
                onClick={handleDelete}
                disabled={deleting}
                className="flex-1 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {deleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}

      {openEdit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <h2 className="text-xl font-bold text-gray-900">Edit Product</h2>

            <p className="mt-1 text-sm text-gray-500">
              Update your product details below.
            </p>

            <div className="mt-5 space-y-4">
              {/* Product Name */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Product Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={editData.name}
                  onChange={handleEditChange}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-orange-500"
                />
              </div>

              {/* Price */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Price (₹)
                </label>
                <input
                  type="number"
                  name="price"
                  min="0"
                  value={editData.price}
                  onChange={handleEditChange}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-orange-500"
                />
              </div>

              {/* Category */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Category
                </label>
                <select
                  name="category"
                  value={editData.category}
                  onChange={handleEditChange}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-orange-500"
                >
                  <option value="" disabled>
                    Select category
                  </option>

                  {categories
                    .filter((category) => category.value !== "")
                    .map((category) => (
                      <option key={category.value} value={category.value}>
                        {category.label}
                      </option>
                    ))}
                </select>
              </div>

              {/* Quantity */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Quantity
                </label>
                <input
                  type="number"
                  name="quantity"
                  min="0"
                  value={editData.quantity}
                  onChange={handleEditChange}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-orange-500"
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setOpenEdit(false)}
                disabled={editing}
                className="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-100"
              >
                Close
              </button>

              <button
                onClick={handleEdit}
                disabled={editing}
                className="flex-1 rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-50"
              >
                {editing ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProductCard;
