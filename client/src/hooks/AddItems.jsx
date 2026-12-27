import { useEffect, useState } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";

const categories = [
  "Footwear",
  "Electronics",
  "Bags",
  "Watches",
  "Fashion",
  "Accessories",
  "books",
  "Home",
  "Gaming",
  "Sports",
];

const AddProduct = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    quantity: "",
    image: null,
  });

  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Create image preview
  useEffect(() => {
    if (!formData.image) {
      setPreview("");
      return;
    }

    const imageUrl = URL.createObjectURL(formData.image);
    setPreview(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);
  }, [formData.image]);

  // Handle text inputs and image
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "image" ? files[0] : value,
    }));
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      price: "",
      category: "",
      quantity: "",
      image: null,
    });

    setError("");
    setSuccess("");
  };

  // Submit product
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const data = new FormData();

      data.append("name", formData.name);
      data.append("description", formData.description);
      data.append("price", formData.price);
      data.append("category", formData.category);
      data.append("quantity", formData.quantity);
      data.append("image", formData.image);

      const response = await api.post("/admin/addProduct", data);
      window.dispatchEvent(new Event("products-updated"));
      setSuccess(response.data.message || "Product added successfully!");
      toast.success(response.data.message || "Product added successfully!");
      resetForm();
      onClose?.();
    } catch (error) {
      console.error("Add product error:", error);
      setError(error.response?.data?.message || "Item couldn't be added");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] px-4 py-8 md:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
            Add New Product
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Add a new item to your OnePick store.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-8"
        >
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Product Name */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Product Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter product name"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#C2410C]"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Product Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter product description"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm"
                required
              />
            </div>

            {/* Price */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Price (₹)
              </label>

              <input
                type="number"
                name="price"
                min="0.01"
                step="0.01"
                value={formData.price}
                onChange={handleChange}
                placeholder="Enter price"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#C2410C]"
                required
              />
            </div>

            {/* Quantity */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Quantity
              </label>

              <input
                type="number"
                name="quantity"
                min="0"
                step="1"
                value={formData.quantity}
                onChange={handleChange}
                placeholder="Enter quantity"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#C2410C]"
                required
              />
            </div>

            {/* Category */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Category
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#C2410C]"
                required
              >
                <option value="" disabled>
                  Select category
                </option>

                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Image Upload */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Product Image
              </label>

              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-300 p-3 text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-orange-100 file:px-4 file:py-2 file:font-semibold file:text-[#C2410C]"
                required
              />
            </div>

            {/* Image Preview */}
            {preview && (
              <div className="md:col-span-2">
                <p className="mb-2 text-sm font-semibold text-gray-700">
                  Image Preview
                </p>

                <img
                  src={preview}
                  alt="Product preview"
                  className="h-40 w-40 rounded-xl border border-gray-200 object-cover"
                />
              </div>
            )}
          </div>

          {/* Error and Success */}
          {error && (
            <p className="mt-5 text-sm font-medium text-red-600">{error}</p>
          )}

          {success && (
            <p className="mt-5 text-sm font-medium text-green-600">{success}</p>
          )}

          {/* Buttons */}
          <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={resetForm}
              disabled={loading}
              className="rounded-xl border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-100 disabled:opacity-50"
            >
              Reset
            </button>

            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-[#C2410C] px-6 py-3 text-sm font-semibold text-white hover:bg-[#9A3412] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Uploading..." : "+ Add Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
