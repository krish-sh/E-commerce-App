import { useState } from "react";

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

const AddProduct = () => {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    quantity: "",
    image: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] px-4 py-8 md:px-8">

      <div className="mx-auto max-w-3xl">

        {/* Heading */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
            Add New Product
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Add a new item to your OnePick store.
          </p>
        </div>

        {/* Form Card */}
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
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-[#C2410C] focus:ring-2 focus:ring-orange-100"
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
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#C2410C] focus:ring-2 focus:ring-orange-100"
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
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#C2410C] focus:ring-2 focus:ring-orange-100"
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
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#C2410C] focus:ring-2 focus:ring-orange-100"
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

            {/* Image URL */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Product Image URL
              </label>

              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#C2410C] focus:ring-2 focus:ring-orange-100"
                required
              />
            </div>

            {/* Image Preview */}
            {formData.image && (
              <div className="md:col-span-2">
                <p className="mb-2 text-sm font-semibold text-gray-700">
                  Image Preview
                </p>

                <img
                  src={formData.image}
                  alt="Product preview"
                  className="h-40 w-40 rounded-xl border border-gray-200 object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>
            )}

          </div>

          {/* Buttons */}
          <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

            <button
              type="reset"
              onClick={() =>
                setFormData({
                  name: "",
                  price: "",
                  category: "",
                  quantity: "",
                  image: "",
                })
              }
              className="rounded-xl border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
            >
              Reset
            </button>

            <button
              type="submit"
              className="rounded-xl bg-[#C2410C] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#9A3412] active:scale-[0.98]"
            >
              + Add Product
            </button>

          </div>

        </form>
      </div>
    </div>
  );
};

export default AddProduct;
